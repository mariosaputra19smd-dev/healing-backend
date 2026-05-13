const express = require('express');
const cors = require('cors');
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

// Enable CORS for mobile app
app.use(cors({
  origin: '*', // Izinkan semua origin untuk mempermudah testing mobile
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API Routes
app.post('/api/register', async (req, res) => {
  try {
    await registerUser(req, res);
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    await loginUser(req, res);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/settings', async (req, res) => {
  try {
    await getUserSettings(req, res);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/settings', async (req, res) => {
  try {
    await updateUserSettings(req, res);
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/mentor/chat', async (req, res) => {
  try {
    await mentorChat(req, res);
  } catch (error) {
    console.error('Mentor chat error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/challenges', async (req, res) => {
  try {
    await getChallenges(req, res);
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/challenges/:id', async (req, res) => {
  try {
    await getChallengeDetails(req, res);
  } catch (error) {
    console.error('Get challenge details error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/start', async (req, res) => {
  try {
    await startChallenge(req, res);
  } catch (error) {
    console.error('Start challenge error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/complete', async (req, res) => {
  try {
    await completeChallengeRoute(req, res);
  } catch (error) {
    console.error('Complete challenge error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/play', async (req, res) => {
  try {
    await playChallenge(req, res);
  } catch (error) {
    console.error('Play challenge error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/challenges/:id/submit', async (req, res) => {
  try {
    await submitChallenge(req, res);
  } catch (error) {
    console.error('Submit challenge error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/pet/status', async (req, res) => {
  try {
    await getPetStatus(req, res);
  } catch (error) {
    console.error('Get pet status error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/pet/feed', async (req, res) => {
  try {
    await feedPet(req, res);
  } catch (error) {
    console.error('Feed pet error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// Start server
const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`🧠 Healing App Backend berjalan di http://0.0.0.0:${port}`);
  console.log(`🚀 API tersedia di http://localhost:${port}/api`);
  console.log(`📱 Siap untuk akses mobile app`);
});

module.exports = app;