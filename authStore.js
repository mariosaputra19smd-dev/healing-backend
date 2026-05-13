const crypto = require('crypto');
const { saveUser, findUserByEmail: dbFindUserByEmail } = require('./database');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function hashPassword(password) {
  return crypto.createHash('sha256').update(password, 'utf8').digest('hex');
}

async function findUserByEmail(email) {
  if (!email) return null;
  return await dbFindUserByEmail(email);
}

async function addUser({ name, email, password }) {
  const user = {
    name,
    email: email.toLowerCase().trim(),
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
    settings: {
      notificationsEnabled: true,
      theme: 'light',
      appVersion: '0.1.0',
    },
    progress: {
      focusMinutesToday: 0,
      streakDays: 0,
      last7Days: [],
      challengeHistory: [],
      xp: 0,
      lastActiveDate: null,
    },
    pet: {
      name: 'Kibo',
      level: 3,
      hunger: 60,
      happiness: 85,
      energy: 40,
      lastFedAt: null,
    },
  };

  return await saveUser(user);
}

function verifyPassword(user, password) {
  if (!user || !password) return false;
  return user.passwordHash === hashPassword(password);
}

function getSettings(email) {
  return findUserByEmail(email).then(user => user ? user.settings : null);
}

async function updateSettings(email, changes) {
  const user = await findUserByEmail(email);
  if (!user) return null;
  user.settings = {
    ...user.settings,
    ...changes,
  };
  await saveUser(user);
  return user.settings;
}

async function updateUserProgress(email, progressUpdates) {
  const user = await findUserByEmail(email);
  if (!user) return null;
  user.progress = {
    ...user.progress,
    ...progressUpdates,
  };
  await saveUser(user);
  return user.progress;
}

async function updateUserPet(email, petUpdates) {
  const user = await findUserByEmail(email);
  if (!user) return null;
  user.pet = {
    ...user.pet,
    ...petUpdates,
  };
  await saveUser(user);
  return user.pet;
}

module.exports = {
  validateEmail,
  hashPassword,
  findUserByEmail,
  addUser,
  verifyPassword,
  getSettings,
  updateSettings,
  updateUserProgress,
  updateUserPet,
};
