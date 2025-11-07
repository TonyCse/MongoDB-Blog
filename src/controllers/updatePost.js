const path = require('path');
const BlogPost = require('../models/BlogPost');

module.exports = async (req, res) => {
  const p = await BlogPost.findById(req.params.id);
  if (!p) return res.redirect('/list');

  p.title = req.body.title;
  p.body = req.body.body;
  p.username = req.body.username || p.username;

  if (req.files && req.files.image) {
    const img = req.files.image;
    const saveAs = `${Date.now()}_${img.name}`;
    await img.mv(path.resolve(__dirname, '../../public/assets/img', saveAs));
    p.image = '/assets/img/' + saveAs;
  }

  await p.save();
  res.redirect('/post/' + p._id);
};
