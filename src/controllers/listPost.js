const BlogPost = require('../models/BlogPost');

module.exports = async (_req, res) => {
  const blogposts = await BlogPost.find({}).sort({ datePosted: -1 })
    .populate('user', 'username');
  res.render('list', { blogposts });
};
