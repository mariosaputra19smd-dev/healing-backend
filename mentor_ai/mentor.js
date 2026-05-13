const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-pro';

function buildPromptMessages(messages = []) {
  const systemMessage = {
    role: 'system',
    content: 'Kamu adalah Mentor AI Healing yang menjawab pertanyaan pengguna dengan empati dan dukungan. Fokus pada pemulihan kognitif, kesejahteraan mental, dan konteks percakapan. Jawaban harus singkat, jelas, dan menenangkan.',
  };

  const normalized = Array.isArray(messages)
    ? messages.map((message) => ({
        role: message.role === 'assistant' ? 'assistant' : 'user',
        content: String(message.content || '').trim(),
      }))
    : [];

  return [systemMessage, ...normalized];
}

function extractTextFromGeminiResponse(json) {
  const candidate = json?.candidates?.[0];
  if (!candidate) return null;

  if (typeof candidate?.content === 'string') {
    return candidate.content;
  }

  if (Array.isArray(candidate?.content)) {
    return candidate.content
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item?.text) return item.text;
        return '';
      })
      .join('')
      .trim();
  }

  return null;
}

async function callGemini(messages) {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY tidak disetel di environment.');
  }

  const response = await fetch(
    `https://gemini.googleapis.com/v1/models/${encodeURIComponent(GEMINI_MODEL)}:generateMessage`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GEMINI_API_KEY}`,
      },
      body: JSON.stringify({
        prompt: {
          messages,
        },
        temperature: 0.7,
        maxOutputTokens: 512,
        candidateCount: 1,
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${errorText}`);
  }

  const json = await response.json();
  const text = extractTextFromGeminiResponse(json);

  if (!text) {
    throw new Error('Tidak dapat mengekstrak respons dari Gemini API.');
  }

  return text;
}

async function mentorChat(req, res) {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Body harus berisi array messages dengan setidaknya satu pesan user.',
      });
    }

    const promptMessages = buildPromptMessages(messages);
    const answer = await callGemini(promptMessages);

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Terjadi kesalahan saat memanggil Gemini API.',
    });
  }
}

module.exports = { mentorChat };
