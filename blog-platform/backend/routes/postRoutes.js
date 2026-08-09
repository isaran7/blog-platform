const express = require('express');
const {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getMyPosts,
} = require('../controllers/postController');
const { getComments, addComment } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/mine/all', protect, getMyPosts);

router.route('/').get(getPosts).post(protect, createPost);

router.route('/:id').get(getPostById).put(protect, updatePost).delete(protect, deletePost);

// Nested comment routes
router.route('/:postId/comments').get(getComments).post(protect, addComment);

module.exports = router;
