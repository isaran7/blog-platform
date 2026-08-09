const Post = require('../models/Post');
const Comment = require('../models/Comment');

// @desc    Get all posts (supports search, category filter, sorting, pagination)
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res, next) => {
  try {
    const { search, category, sort, page = 1, limit = 9 } = req.query;

    const query = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOption = { createdAt: -1 }; // latest first by default
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'latest') sortOption = { createdAt: -1 };

    const skip = (Number(page) - 1) * Number(limit);

    const [posts, total] = await Promise.all([
      Post.find(query).populate('author', 'name email').sort(sortOption).skip(skip).limit(Number(limit)),
      Post.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      data: {
        posts,
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post by id
// @route   GET /api/posts/:id
// @access  Public
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name email bio');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    res.status(200).json({ success: true, data: { post } });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res, next) => {
  try {
    const { title, content, image, category, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required' });
    }

    const post = await Post.create({
      title,
      content,
      image: image || '',
      category: category || 'General',
      tags: Array.isArray(tags) ? tags : tags ? String(tags).split(',').map((t) => t.trim()) : [],
      author: req.user._id,
    });

    const populatedPost = await post.populate('author', 'name email');

    res.status(201).json({ success: true, message: 'Post created successfully', data: { post: populatedPost } });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a post (author only)
// @route   PUT /api/posts/:id
// @access  Private
const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You are not authorized to edit this post' });
    }

    const { title, content, image, category, tags } = req.body;

    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    if (image !== undefined) post.image = image;
    if (category !== undefined) post.category = category;
    if (tags !== undefined) {
      post.tags = Array.isArray(tags) ? tags : String(tags).split(',').map((t) => t.trim());
    }

    await post.save();
    const populatedPost = await post.populate('author', 'name email');

    res.status(200).json({ success: true, message: 'Post updated successfully', data: { post: populatedPost } });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a post (author only)
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You are not authorized to delete this post' });
    }

    await Comment.deleteMany({ post: post._id });
    await post.deleteOne();

    res.status(200).json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get posts created by the logged in user
// @route   GET /api/posts/mine/all
// @access  Private
const getMyPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({ author: req.user._id }).populate('author', 'name email').sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: { posts } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPosts, getPostById, createPost, updatePost, deletePost, getMyPosts };
