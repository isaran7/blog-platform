import { Link } from 'react-router-dom';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

const stripToExcerpt = (html, length = 120) => {
  const text = html.replace(/\s+/g, ' ').trim();
  return text.length > length ? `${text.slice(0, length)}...` : text;
};

const BlogCard = ({ post }) => {
  return (
    <article className="blog-card">
      <Link to={`/blogs/${post._id}`} className="blog-card-image-link">
        <img src={post.image || FALLBACK_IMAGE} alt={post.title} className="blog-card-image" />
        <span className="blog-card-category">{post.category}</span>
      </Link>
      <div className="blog-card-body">
        <h3 className="blog-card-title">
          <Link to={`/blogs/${post._id}`}>{post.title}</Link>
        </h3>
        <p className="blog-card-excerpt">{stripToExcerpt(post.content)}</p>
        <div className="blog-card-meta">
          <span>{post.author?.name || 'Unknown author'}</span>
          <span>•</span>
          <span>{formatDate(post.createdAt)}</span>
          <span>•</span>
          <span>{post.commentCount || 0} comments</span>
        </div>
        <Link to={`/blogs/${post._id}`} className="btn btn-primary btn-sm blog-card-cta">
          Read More
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
