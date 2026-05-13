const {
  findUserByEmail,
  addUser,
  validateEmail,
  hashPassword,
} = require('../authStore');

function registerUser(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Nama, email, dan kata sandi wajib diisi.',
    });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Format email tidak valid.',
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: 'Kata sandi harus minimal 8 karakter.',
    });
  }

  if (findUserByEmail(email)) {
    return res.status(409).json({
      success: false,
      message: 'Email sudah terdaftar.',
    });
  }

  const newUser = addUser({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
  });

  return res.status(201).json({
    success: true,
    message: 'Pendaftaran berhasil.',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
  });
}

module.exports = { registerUser };
