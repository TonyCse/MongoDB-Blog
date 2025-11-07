const bcrypt = require('bcrypt');
const User = require('../models/User');

module.exports = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      req.flash('error', 'Tous les champs sont obligatoires.');
      return res.redirect('/auth/register');
    }
    const exists = await User.findOne({ email });
    if (exists) {
      req.flash('error', 'Cet email est déjà utilisé.');
      return res.redirect('/auth/register');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash });

    req.session.userId = user._id;
    req.session.username = user.username;

    req.flash('success', 'Compte créé, bienvenue !');
    res.redirect('/');
  } catch (err) {
    console.error('usersRegister error:', err);
    req.flash('error', 'Impossible de créer le compte.');
    res.redirect('/auth/register');
  }
};
