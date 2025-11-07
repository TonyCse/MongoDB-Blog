const bcrypt = require('bcrypt');
const User = require('../models/User');

module.exports = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.session.old = { email };
      req.flash('error', 'Email ou mot de passe incorrect.');
      return res.redirect('/auth/login');
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      req.session.old = { email };
      req.flash('error', 'Email ou mot de passe incorrect.');
      return res.redirect('/auth/login');
    }

    req.session.userId = user._id;
    req.session.username = user.username;
    req.flash('success', 'Connecté.');
    res.redirect('/');
  } catch (err) {
    console.error('usersLogin error:', err);
    req.session.old = { email: req.body.email || '' };
    req.flash('error', 'Connexion impossible.');
    res.redirect('/auth/login');
  }
};
