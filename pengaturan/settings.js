const { getSettings, updateSettings } = require('../authStore');

function getUserSettings(req, res) {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Parameter email diperlukan untuk mengambil pengaturan.',
    });
  }

  const settings = getSettings(email);

  if (!settings) {
    return res.status(404).json({
      success: false,
      message: 'Pengguna tidak ditemukan.',
    });
  }

  return res.status(200).json({
    success: true,
    settings,
  });
}

function updateUserSettings(req, res) {
  const { email, notificationsEnabled, theme } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email diperlukan untuk memperbarui pengaturan.',
    });
  }

  const payload = {};

  if (typeof notificationsEnabled === 'boolean') {
    payload.notificationsEnabled = notificationsEnabled;
  }

  if (theme) {
    const normalizedTheme = theme.toLowerCase();
    if (!['light', 'dark'].includes(normalizedTheme)) {
      return res.status(400).json({
        success: false,
        message: 'Tema harus "light" atau "dark".',
      });
    }
    payload.theme = normalizedTheme;
  }

  if (Object.keys(payload).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Tidak ada pengaturan yang valid untuk diperbarui.',
    });
  }

  const updatedSettings = updateSettings(email, payload);

  if (!updatedSettings) {
    return res.status(404).json({
      success: false,
      message: 'Pengguna tidak ditemukan.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Pengaturan berhasil diperbarui.',
    settings: updatedSettings,
  });
}

module.exports = {
  getUserSettings,
  updateUserSettings,
};
