const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BlogPostSchema = new Schema({
  title: { type: String, required: true, trim: true },
  body:  { type: String, required: true },
  image: String,
  slug:  { type: String, index: true },
  user:  { type: Schema.Types.ObjectId, ref: 'User', required: true },
  username: String,
  datePosted: { type: Date, default: () => new Date() }
});

module.exports = mongoose.model('BlogPost', BlogPostSchema);
