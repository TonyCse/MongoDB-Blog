exports.requireAuth = (req, res, next) => {
  if (req.session && req.session.userId) return next();
  req.flash('error', 'Veuillez vous connecter.');
  return res.redirect('/auth/login');
};

exports.guestOnly = (req, res, next) => {
  if (req.session && req.session.userId) return res.redirect('/');
  next();
};
