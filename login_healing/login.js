const { findUserByEmail, verifyPassword } = require('../authStore');

function loginUser(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email dan kata sandi wajib diisi.',
    });
  }

  const user = findUserByEmail(email);
  if (!user || !verifyPassword(user, password)) {
    return res.status(401).json({
      success: false,
      message: 'Email atau kata sandi salah.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Login berhasil.',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
}

module.exports = { loginUser };
