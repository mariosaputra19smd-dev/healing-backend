const { findUserByEmail, updateUserPet } = require('../authStore');

const DEFAULT_PET_STATE = {
  name: 'Kibo',
  level: 3,
  hunger: 60,
  happiness: 85,
  energy: 40,
  lastFedAt: null,
};

function ensurePetState(user) {
  if (!user.pet) {
    user.pet = { ...DEFAULT_PET_STATE, lastFedAt: null };
  }
  return user.pet;
}

function clamp(value, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

function getPetStatus(req, res) {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email pengguna diperlukan untuk mengambil status pet.',
    });
  }

  const user = findUserByEmail(email);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Pengguna tidak ditemukan.',
    });
  }

  const pet = ensurePetState(user);
  return res.status(200).json({
    success: true,
    pet,
  });
}

async function feedPet(req, res) {
  const { email, foodAmount = 25 } = req.body;
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email pengguna diperlukan untuk memberi makan pet.',
    });
  }

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Pengguna tidak ditemukan.',
    });
  }

  const pet = ensurePetState(user);

  pet.hunger = clamp(pet.hunger + Number(foodAmount));
  pet.happiness = clamp(pet.happiness + Math.round(foodAmount * 0.5));
  pet.energy = clamp(pet.energy + Math.round(foodAmount * 0.25));
  pet.lastFedAt = new Date().toISOString();

  if (pet.hunger >= 100 && pet.level < 10) {
    pet.level += 1;
  }

  await updateUserPet(email, pet);

  return res.status(200).json({
    success: true,
    message: 'Pet telah diberi makan dan status diperbarui.',
    pet,
  });
}

module.exports = {
  getPetStatus,
  feedPet,
};
