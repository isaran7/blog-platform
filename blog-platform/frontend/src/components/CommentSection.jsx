import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import commentService from '../services/commentService';
import CommentItem from './CommentItem';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const CommentSection = ({ postId, onCommentCountChange }) => {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadComments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await commentService.getComments(postId);
      setComments(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load comments');
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setFormError('Comment cannot be empty');
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      const newComment = await commentService.addComment(postId, text.trim());
      setComments((prev) => [newComment, ...prev]);
      setText('');
      onCommentCountChange && onCommentCountChange((count) => count + 1);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    const confirmed = window.confirm('Delete this comment? This cannot be undone.');
    if (!confirmed) return;

    try {
      await commentService.deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      onCommentCountChange && onCommentCountChange((count) => Math.max(0, count - 1));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete comment');
    }
  };

  return (
    <section className="comment-section">
      <h3>Comments ({comments.length})</h3>

      {isAuthenticated ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <textarea
            rows={3}
            placeholder="Share your thoughts..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          {formError && <span className="field-error">{formError}</span>}
          <button type="submit" className="btn btn-primary btn-sm" disabled={submitting}>
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <p className="comment-login-prompt">
          <Link to="/login">Login</Link> to join the conversation.
        </p>
      )}

      {loading && <LoadingSpinner label="Loading comments..." />}
      {error && <ErrorMessage message={error} onRetry={loadComments} />}

      {!loading && !error && comments.length === 0 && (
        <p className="empty-state">No comments yet. Be the first to comment!</p>
      )}

      <div className="comment-list">
        {comments.map((comment) => (
          <CommentItem key={comment._id} comment={comment} currentUserId={user?._id} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  );
};

export default CommentSection;
