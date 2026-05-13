const express = require('express');
const { registerUser } = require('./daftar_healing/register');
const { loginUser } = require('./login_healing/login');
const { getUserSettings, updateUserSettings } = require('./pengaturan/settings');
const { mentorChat } = require('./mentor_ai/mentor');
const {
  getChallenges,
  getChallengeDetails,
  startChallenge,
  completeChallengeRoute,
  playChallenge,
  submitChallenge,
} = require('./tes_tantangan_terintegrasi/challenge');
const { getPetStatus, feedPet } = require('./rawat_personalisasi_pet/pet');

const app = express();
app.use(express.json());

app.post('/api/register', async (req, res) => {
  try {
    await registerUser(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    await loginUser(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/settings', async (req, res) => {
  try {
    await getUserSettings(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/settings', async (req, res) => {
  try {
    await updateUserSettings(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/mentor/chat', mentorChat);
app.get('/api/challenges', async (req, res) => {
  try {
    await getChallenges(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/challenges/:id', async (req, res) => {
  try {
    await getChallengeDetails(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/start', async (req, res) => {
  try {
    await startChallenge(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/complete', async (req, res) => {
  try {
    await completeChallengeRoute(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/play', async (req, res) => {
  try {
    await playChallenge(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/submit', async (req, res) => {
  try {
    await submitChallenge(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/pet/status', async (req, res) => {
  try {
    await getPetStatus(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/pet/feed', async (req, res) => {
  try {
    await feedPet(req, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Auth backend berjalan di http://localhost:${port}`);
  console.log('Endpoints: POST /api/register, POST /api/login, GET /api/settings, PUT /api/settings, POST /api/mentor/chat, GET /api/challenges, GET /api/challenges/:id, POST /api/challenges/:id/start, POST /api/challenges/:id/complete, GET /api/pet/status, POST /api/pet/feed');
});

