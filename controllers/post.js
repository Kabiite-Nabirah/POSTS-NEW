const Post = require('../models/post');

const createPost = async (req, res) => {
    const post = req.body;

    const newPost = new Post({...post, creator: req.userId, createdAt: new Date().toISOString()})

    try {
        await newPost.save();
        res.status(201).json({ message: 'Post created successfully', result: newPost});
    } catch (error) {
        res.status(500).json({ message: 'Error while creating post', error: error.message });
    }
}


const getPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json({ message: 'Posts fetched sucessfully', result: posts});
    } catch (error) {
        res.status(500).json({ message: 'Error while fetching posts', error: error.message});
    }
}

const getPostById = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found'});
        }

        res.status(200).json({ message: 'Post fetched sucessfully', result: post });

    } catch (error) {
        res.status(500).json({ message: 'Error while fetching post', error: error.message});
    }
}

const getPostsByUser = async (req, res) => {
    const { creator } = req.params;

    try {
        const posts = await Post.find({ creator });

        res.status(200).json({ message: 'User posts fetched successfully', result: posts});

    } catch (error) {
        res.status(500).json({ message: 'Error while fetching user posts', error: error.message});
    }
}

const updatePost = async (req, res) => {
     const { id } = req.params;
    const { title, content } = req.body;

     try {
        const existingPost = await Post.findById(id);

        if (!existingPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (req.userId !== existingPost.creator) {
            return res.status(403).json({ message: 'Unauthorized access, you are not the owner of this post' })
        }

        existingPost.title = title;
        existingPost.content = content;

        await existingPost.save();

        res.status(200).json({ message: 'Post updated successfully', result: existingPost });

     } catch (error) {
         res.status(500).json({ message: 'Error while updating post', error: error.message });
              
     }

}

const deletePost = async (req, res) => {
    const { id } = req.params;

    try {
        const existingPost = await Post.findById(id);

        if (!existingPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (req.userId !== existingPost.creator) {
            return res.status(403).json({ message: 'Unauthorized access, you are not the owner of this post'});
        }

        await Post.findByIdAndDelete(id);

        res.status(200).json({ message: 'Post deleted successfully'});

    } catch (error) {
        res.status(500).json({ message: 'Error while deleting post', error: error.message});
    }
}

module.exports = {
    createPost,
    getPosts,
    getPostById,
    getPostsByUser,
    updatePost,
    deletePost

}