const BlogPost = require('../models/BlogPost');

module.exports = async (req, res) => {
  const blogpost = await BlogPost.findById(req.params.id);
  if (!blogpost) return res.redirect('/list');
  res.render('edit', { blogpost });
};
