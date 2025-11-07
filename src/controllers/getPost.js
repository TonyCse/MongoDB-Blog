const BlogPost = require('../models/BlogPost');

module.exports = async (req, res) => {
  const post = await BlogPost.findById(req.params.id)
    .populate('user', 'username email');
  if (!post) return res.redirect('/list');
  res.render('post', { blogpost: post });
};
