const express = require('express');

const { createPost, getPosts, getPostById, getPostsByUser, updatePost, deletePost } = require('../controllers/post');

const auth = require('../middlewares/auth');

const router = express.Router();

router.post('/', auth, createPost);

router.get('/', getPosts);

router.get('/user/:userId', getPostsByUser);

router.get('/:id', getPostById);

router.put('/:id', auth, updatePost);

router.delete('/:id', auth, deletePost);

module.exports = router;