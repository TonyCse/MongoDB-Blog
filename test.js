const mongoose = require('mongoose');
const BlogPost = require('./src/models/BlogPost');

async function main() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/my_blog');

    const doc = await BlogPost.create({
      title: "The Mythbuster’s Guide to Saving Money on Energy Bills V3 of blog",
      body: "If you have been here a long time, you might remember when I went on TV to talk about this topic..."
    });

    console.log('OK =>', doc);
  } catch (err) {
    console.error('Erreur =>', err);
  } finally {
    await mongoose.connection.close();
  }
}

main();
