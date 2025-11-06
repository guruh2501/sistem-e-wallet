const User = require('../models/user.model')

// get profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ status: 'success', data: { profile: user } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Gagal mengambil profil' });
  }
};

// update profile (username, email)
exports.updateProfile = async (req, res) => {
  try {
    const { username, email } = req.body;
    const update = {};
    if (username) update.username = username;
    if (email) update.email = email;

    const user = await User.findByIdAndUpdate(req.user._id, update, { new: true }).select('-password');
    res.json({ status: 'success', data: { profile: user } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Gagal mengupdate profil' });
  }
};

// update profile image (accept imageUrl in body)
exports.updateProfileImage = async (req, res) => {
  try {
    const { imageUrl } = req.body;
    if (!imageUrl) return res.status(400).json({ status: 'error', message: 'imageUrl diperlukan' });

    const user = await User.findByIdAndUpdate(req.user._id, { imageUrl }, { new: true }).select('-password');
    res.json({ status: 'success', data: { profile: user } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Gagal mengupdate image profil' });
  }
};