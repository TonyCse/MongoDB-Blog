module.exports = (req, res, next) => {
  const errors = [];
  const title = (req.body.title || '').trim();
  const body  = (req.body.body  || '').trim();

  if (!title) errors.push('Le titre est obligatoire.');
  if (!body)  errors.push('La description est obligatoire.');

  if (errors.length) {
    req.session.old = { title: req.body.title || '', body: req.body.body || '' };
    req.flash('error', errors.join(' '));
    return res.redirect('/post/new');
  }

  next();
};
