require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const fileUpload = require('express-fileupload');
const bodyParser = require('body-parser');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');

const homeController = require('./src/controllers/home');
const newPostController = require('./src/controllers/newPost');
const getPostController = require('./src/controllers/getPost');
const storePostController = require('./src/controllers/storePost');
const editPostController = require('./src/controllers/editPost');
const updatePostController = require('./src/controllers/updatePost');
const deletePostController = require('./src/controllers/deletePost');
const listPostController  = require('./src/controllers/listPost');
const loginController     = require('./src/controllers/login');
const registerController  = require('./src/controllers/register');
const usersRegisterController = require('./src/controllers/usersRegister');
const usersLoginController    = require('./src/controllers/usersLogin');
const logoutController        = require('./src/controllers/logout');

const validateMiddleware = require('./src/middleware/validateMiddleware');
const { requireAuth, guestOnly } = require('./src/middleware/auth');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public'), { index: false }));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(fileUpload());
app.use(methodOverride('_method'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'dev',
  resave: false,
  saveUninitialized: true
}));
app.use(flash());

app.use((req, res, next) => {
  res.locals.flash = {
    success: req.flash('success'),
    error:   req.flash('error'),
    info:    req.flash('info')
  };
  res.locals.old = req.session.old || {};
  delete req.session.old;
  res.locals.currentUser = req.session?.username || null;
  next();
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connecté'))
  .catch(console.error);

app.get('/', homeController);
app.get('/about', (_req, res) => res.render('about'));
app.get('/contact', (_req, res) => res.render('contact'));
app.get('/list', listPostController);

app.get('/auth/login',    guestOnly,  loginController);
app.get('/auth/register', guestOnly,  registerController);
app.post('/users/register', guestOnly, usersRegisterController);
app.post('/users/login',    guestOnly, usersLoginController);
app.post('/auth/logout',    requireAuth, logoutController);

app.get('/post/new',           requireAuth, newPostController);
app.post('/posts/store',       requireAuth, validateMiddleware, storePostController);
app.get('/post/:id',                         getPostController);
app.get('/post/:id/edit',      requireAuth, editPostController);
app.put('/post/:id',           requireAuth, validateMiddleware, updatePostController);
app.delete('/post/:id',        requireAuth, deletePostController);

app.get('/p/:slug', async (req, res) => {
  const BlogPost = require('./src/models/BlogPost');
  const post = await BlogPost.findOne({ slug: req.params.slug });
  if (!post) return res.redirect('/list');
  res.render('post', { blogpost: post });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
