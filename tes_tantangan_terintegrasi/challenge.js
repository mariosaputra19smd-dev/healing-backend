const { findUserByEmail, updateUserProgress } = require('../authStore');

const CHALLENGES = [
  {
    id: 'pattern-recognition',
    title: 'Deteksi Pola',
    description: 'Identifikasi urutan visual yang kompleks untuk melatih pengenalan pola spasial.',
    type: 'level',
    level: 1,
    rewardXp: 50,
    durationMinutes: 5,
    category: 'memory',
  },
  {
    id: 'deep-reading',
    title: 'Membaca Mendalam',
    description: 'Fokus pada satu teks tanpa gangguan. Menguji kemampuan perhatian tekstual.',
    type: 'timed',
    durationMinutes: 10,
    rewardXp: 120,
    category: 'attention',
  },
  {
    id: 'attention-audit',
    title: 'Audit Perhatian',
    description: 'Evaluasi tingkat fokus Anda saat ini dengan serangkaian pertanyaan singkat.',
    type: 'quiz',
    rewardXp: 25,
    category: 'assessment',
  },
  {
    id: 'color-word',
    title: 'Warna & Kata',
    description: 'Uji kecepatan reaksi Anda dengan mencocokkan nama warna dengan warna yang ditampilkan.',
    type: 'reaction',
    rewardXp: 40,
    durationMinutes: 4,
    category: 'cognitive',
  },
  {
    id: 'number-memory',
    title: 'Ingatan Angka',
    description: 'Latih memori kerja Anda dengan mengingat urutan angka yang semakin panjang.',
    type: 'sequence',
    rewardXp: 35,
    durationMinutes: 5,
    category: 'working_memory',
  },
];

// Gameplay logic for each challenge type
function generatePatternRecognition() {
  const patterns = ['circle', 'square', 'triangle', 'star', 'diamond'];
  const sequence = [];
  for (let i = 0; i < 4; i++) {
    sequence.push(patterns[Math.floor(Math.random() * patterns.length)]);
  }
  const nextPattern = patterns[Math.floor(Math.random() * patterns.length)];
  return {
    sequence,
    options: patterns,
    correctAnswer: nextPattern,
  };
}

function generateDeepReading() {
  const texts = [
    "Fokus adalah kemampuan untuk mengarahkan perhatian pada satu hal tanpa terganggu. Dalam era digital saat ini, fokus menjadi keterampilan yang sangat berharga namun sulit dipertahankan.",
    "Meditasi mindfulness membantu melatih kesadaran penuh terhadap momen sekarang. Dengan berlatih secara konsisten, kita dapat meningkatkan kemampuan untuk tetap hadir di saat ini.",
    "Keseimbangan antara kerja dan istirahat penting untuk kesehatan mental. Istirahat yang cukup membantu otak memproses informasi dan memulihkan energi.",
  ];
  const selectedText = texts[Math.floor(Math.random() * texts.length)];
  return {
    text: selectedText,
    durationSeconds: 60, // Reading time
    questions: [
      { question: "Apa topik utama teks?", options: ["Fokus", "Makanan", "Olahraga"], correct: 0 },
      { question: "Apa manfaat dari latihan ini?", options: ["Lebih sehat", "Lebih fokus", "Lebih cepat"], correct: 1 },
    ],
  };
}

function generateAttentionAudit() {
  const questions = [
    { question: "Berapa banyak notifikasi yang Anda terima per hari?", options: ["0-5", "6-20", "21+"], correct: null }, // Subjective
    { question: "Berapa lama Anda bisa fokus tanpa gangguan?", options: ["<5 menit", "5-30 menit", "30+ menit"], correct: null },
    { question: "Seberapa sering Anda merasa terganggu saat bekerja?", options: ["Jarang", "Kadang", "Sering"], correct: null },
  ];
  return { questions };
}

function generateColorWord() {
  const colors = ['merah', 'biru', 'hijau', 'kuning', 'ungu'];
  const items = [];
  for (let i = 0; i < 5; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const word = colors[Math.floor(Math.random() * colors.length)];
    items.push({ color, word, isMatch: color === word });
  }
  return { items, timeLimitSeconds: 30 };
}

function generateNumberMemory() {
  const length = Math.floor(Math.random() * 5) + 3; // 3-7 digits
  const sequence = [];
  for (let i = 0; i < length; i++) {
    sequence.push(Math.floor(Math.random() * 10));
  }
  return { sequence, timeLimitSeconds: 10 };
}

function generateChallengeContent(type) {
  switch (type) {
    case 'pattern-recognition':
      return generatePatternRecognition();
    case 'deep-reading':
      return generateDeepReading();
    case 'attention-audit':
      return generateAttentionAudit();
    case 'color-word':
      return generateColorWord();
    case 'number-memory':
      return generateNumberMemory();
    default:
      return null;
  }
}

function validateAnswer(type, content, userAnswer) {
  switch (type) {
    case 'pattern-recognition':
      return userAnswer === content.correctAnswer;
    case 'deep-reading':
      let score = 0;
      userAnswer.forEach((answer, index) => {
        if (answer === content.questions[index].correct) score++;
      });
      return { correct: score, total: content.questions.length };
    case 'attention-audit':
      // Subjective scoring based on responses
      return { score: Math.floor(Math.random() * 100) }; // Placeholder
    case 'color-word':
      let correct = 0;
      userAnswer.forEach((answer, index) => {
        if (answer === content.items[index].isMatch) correct++;
      });
      return { correct, total: content.items.length };
    case 'number-memory':
      return JSON.stringify(userAnswer) === JSON.stringify(content.sequence);
    default:
      return false;
  }
}

function getChallengeById(id) {
  return CHALLENGES.find((challenge) => challenge.id === id) || null;
}

function ensureProgress(user) {
  if (!user.progress) {
    user.progress = {
      focusMinutesToday: 0,
      streakDays: 0,
      last7Days: [],
      challengeHistory: [],
      xp: 0,
      lastActiveDate: null,
    };
  }
  return user.progress;
}

function formatLast7Days(history) {
  const today = new Date();
  const dateStrings = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const day = new Date(today);
    day.setDate(today.getDate() - offset);
    dateStrings.push(day.toISOString().slice(0, 10));
  }

  return dateStrings.map((dateStr) => {
    const dayEntry = history.find((entry) => entry.date === dateStr);
    return dayEntry ? dayEntry.minutes : 0;
  });
}

function updateDailyProgress(progress, minutes, completedAt = new Date()) {
  const dateKey = completedAt.toISOString().slice(0, 10);
  const existing = progress.last7Days.find((entry) => entry.date === dateKey);

  if (existing) {
    existing.minutes += minutes;
  } else {
    progress.last7Days.push({ date: dateKey, minutes });
  }

  progress.focusMinutesToday = progress.last7Days
    .filter((entry) => entry.date === dateKey)
    .reduce((sum, entry) => sum + entry.minutes, 0);

  const yesterday = new Date(completedAt);
  yesterday.setDate(completedAt.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  if (progress.lastActiveDate === dateKey) {
    // already counted today
  } else if (progress.lastActiveDate === yesterdayKey) {
    progress.streakDays += 1;
  } else {
    progress.streakDays = 1;
  }

  progress.lastActiveDate = dateKey;
  progress.last7Days = progress.last7Days.filter((entry) => {
    const entryDate = new Date(entry.date);
    const cutoff = new Date(completedAt);
    cutoff.setDate(cutoff.getDate() - 6);
    return entryDate >= cutoff;
  });
}

function getUserProgress(user) {
  const progress = ensureProgress(user);
  return {
    focusMinutesToday: progress.focusMinutesToday,
    streakDays: progress.streakDays,
    last7Days: formatLast7Days(progress.last7Days),
    xp: progress.xp,
    challengeHistory: progress.challengeHistory.slice(-5).reverse(),
  };
}

async function completeChallenge(email, challengeId, { minutes = 0, score = null, completedAt = new Date() }) {
  const user = await findUserByEmail(email);
  if (!user) return null;

  const challenge = getChallengeById(challengeId);
  if (!challenge) return null;

  const progress = ensureProgress(user);
  const xpGain = challenge.rewardXp;
  progress.xp += xpGain;
  updateDailyProgress(progress, Number(minutes), new Date(completedAt));

  const historyRecord = {
    challengeId,
    title: challenge.title,
    completedAt: new Date(completedAt).toISOString(),
    minutes: Number(minutes),
    xpGain,
    score,
  };

  progress.challengeHistory.push(historyRecord);

  await updateUserProgress(email, progress);

  return {
    challenge: challenge.title,
    xpGain,
    totalXp: progress.xp,
    progress: getUserProgress(user),
  };
}

function getChallenges(req, res) {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email pengguna diperlukan untuk mengambil tantangan dan progres.',
    });
  }

  const user = findUserByEmail(email);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Pengguna tidak ditemukan.',
    });
  }

  return res.status(200).json({
    success: true,
    challenges: CHALLENGES,
    progress: getUserProgress(user),
  });
}

function getChallengeDetails(req, res) {
  const { id } = req.params;
  const challenge = getChallengeById(id);
  if (!challenge) {
    return res.status(404).json({
      success: false,
      message: 'Tantangan tidak ditemukan.',
    });
  }

  return res.status(200).json({
    success: true,
    challenge,
  });
}

function startChallenge(req, res) {
  const { id } = req.params;
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email pengguna diperlukan untuk memulai tantangan.',
    });
  }

  const user = findUserByEmail(email);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Pengguna tidak ditemukan.',
    });
  }

  const challenge = getChallengeById(id);
  if (!challenge) {
    return res.status(404).json({
      success: false,
      message: 'Tantangan tidak ditemukan.',
    });
  }

  return res.status(200).json({
    success: true,
    message: `Tantangan "${challenge.title}" siap dimulai.`,
    challenge,
  });
}

function completeChallengeRoute(req, res) {
  const { id } = req.params;
  const { email, minutes, score } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email pengguna diperlukan untuk menyelesaikan tantangan.',
    });
  }

  const result = completeChallenge(email, id, { minutes: Number(minutes) || 0, score });
  if (!result) {
    return res.status(404).json({
      success: false,
      message: 'Tantangan atau pengguna tidak ditemukan.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Tantangan selesai, progres telah diperbarui.',
    data: result,
  });
}

async function playChallenge(req, res) {
  const { id } = req.params;
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email pengguna diperlukan untuk memainkan tantangan.',
    });
  }

  try {
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan.',
      });
    }

    const challenge = getChallengeById(id);
    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Tantangan tidak ditemukan.',
      });
    }

    const content = generateChallengeContent(challenge.type);
    if (!content) {
      return res.status(500).json({
        success: false,
        message: 'Tidak dapat generate content tantangan.',
      });
    }

    return res.status(200).json({
      success: true,
      challenge: challenge.title,
      type: challenge.type,
      content,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

async function submitChallenge(req, res) {
  const { id } = req.params;
  const { email, answer, timeSpent } = req.body;

  if (!email || !answer) {
    return res.status(400).json({
      success: false,
      message: 'Email dan jawaban diperlukan.',
    });
  }

  try {
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan.',
      });
    }

    const challenge = getChallengeById(id);
    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Tantangan tidak ditemukan.',
      });
    }

    // Generate content again for validation (in real app, store session)
    const content = generateChallengeContent(challenge.type);
    const validation = validateAnswer(challenge.type, content, answer);

    let score = 0;
    if (typeof validation === 'boolean') {
      score = validation ? 100 : 0;
    } else if (validation.correct !== undefined) {
      score = Math.round((validation.correct / validation.total) * 100);
    } else if (validation.score !== undefined) {
      score = validation.score;
    }

    const minutes = timeSpent ? Math.round(timeSpent / 60) : challenge.durationMinutes || 0;

    const result = await completeChallenge(email, id, { minutes, score });

    return res.status(200).json({
      success: true,
      message: 'Jawaban berhasil disubmit.',
      validation,
      score,
      result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = {
  getChallenges,
  getChallengeDetails,
  startChallenge,
  completeChallengeRoute,
  playChallenge,
  submitChallenge,
};
