const formatDateTime = (dateStr) =>
  new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const CommentItem = ({ comment, currentUserId, onDelete }) => {
  const isOwner = currentUserId && comment.author?._id === currentUserId;

  return (
    <div className="comment-item">
      <div className="comment-avatar">{comment.author?.name?.charAt(0).toUpperCase() || '?'}</div>
      <div className="comment-body">
        <div className="comment-header">
          <span className="comment-author">{comment.author?.name || 'Unknown user'}</span>
          <span className="comment-date">{formatDateTime(comment.createdAt)}</span>
        </div>
        <p className="comment-text">{comment.content}</p>
        {isOwner && (
          <button className="comment-delete-btn" onClick={() => onDelete(comment._id)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default CommentItem;
