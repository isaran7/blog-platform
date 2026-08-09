import { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import postService from '../services/postService';
import useAuth from '../hooks/useAuth';
import CommentSection from '../components/CommentSection';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

const BlogDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [commentCount, setCommentCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  const loadPost = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await postService.getPostById(id);
      setPost(data);
      setCommentCount(data.commentCount || 0);
    } catch (err) {
      setError(err.response?.data?.message || 'Post not found');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadPost();
  }, [loadPost]);

  const isOwner = isAuthenticated && post && user?._id === post.author?._id;

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this post? This cannot be undone.');
    if (!confirmed) return;

    setDeleting(true);
    try {
      await postService.deletePost(id);
      navigate('/my-blogs');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete post');
      setDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading post..." />;
  if (error) return <div className="container"><ErrorMessage message={error} onRetry={loadPost} /></div>;
  if (!post) return null;

  return (
    <article className="container blog-details">
      {post.image && <img src={post.image} alt={post.title} className="blog-details-image" />}

      <span className="blog-details-category">{post.category}</span>
      <h1>{post.title}</h1>

      <div className="blog-details-meta">
        <span>By {post.author?.name || 'Unknown author'}</span>
        <span>•</span>
        <span>{formatDate(post.createdAt)}</span>
        <span>•</span>
        <span>{commentCount} comments</span>
      </div>

      {post.tags && post.tags.length > 0 && (
        <div className="blog-details-tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {isOwner && (
        <div className="blog-details-actions">
          <Link to={`/edit/${post._id}`} className="btn btn-outline btn-sm">
            Edit Post
          </Link>
          <button className="btn btn-danger btn-sm" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete Post'}
          </button>
        </div>
      )}

      <div className="blog-details-content">
        {post.content.split('\n').map((paragraph, idx) => (
          paragraph.trim() ? <p key={idx}>{paragraph}</p> : null
        ))}
      </div>

      <CommentSection postId={post._id} onCommentCountChange={(updater) => setCommentCount(updater)} />
    </article>
  );
};

export default BlogDetails;
