const path = require('path');
const BlogPost = require('../models/BlogPost');

module.exports = async (req, res) => {
  try {
    const authorId = req.session.userId;
    const authorName = req.session.username;

    let imagePath = undefined;
    if (req.files && req.files.image) {
      const image = req.files.image;
      const fileName = Date.now() + '_' + image.name;
      await image.mv(path.resolve(__dirname, '../../public/assets/img', fileName));
      imagePath = `/assets/img/${fileName}`;
    }

    await BlogPost.create({
      title: req.body.title,
      body:  req.body.body,
      image: imagePath,
      user:  authorId,
      username: authorName
    });

    req.flash('success', 'Article publié avec succès.');
    res.redirect('/list');
  } catch (e) {
    console.error('storePost error:', e);
    req.session.old = { title: req.body.title, body: req.body.body };
    req.flash('error', 'Impossible de créer l’article.');
    res.redirect('/post/new');
  }
};