const Post = require('../models/post');

const createPost = async (req, res) => {
    const post = req.body;

    const newPost = new Post({...post, creator: req.userId, created: new Date().toISOString()})

    try {
        await newPost.save();
        res.status(201).json({ message: 'Post created sucessfully', result: newPost});
    } catch (error) {
        res.status(500).json({ message: 'Error while creating post', error: error.message });
    }
}


const getPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json({ message: 'Posts fetched sucessfully', result: posts});
    } catch (error) {
        res.status(500).json({ message: 'Error while fetching posts', error: EvalError.message});
    }
}

module.exports = {
    createPost,
    getPosts
}