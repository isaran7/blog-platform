import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import postService from '../services/postService';
import BlogCard from '../components/BlogCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const MyBlogs = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMyPosts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await postService.getMyPosts();
      setPosts(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load your posts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMyPosts();
  }, [loadMyPosts]);

  return (
    <div className="container blogs-page">
      <div className="section-heading">
        <h1>My Blogs</h1>
        <Link to="/create" className="btn btn-primary btn-sm">
          + New Post
        </Link>
      </div>

      {loading && <LoadingSpinner label="Loading your posts..." />}
      {error && <ErrorMessage message={error} onRetry={loadMyPosts} />}

      {!loading && !error && posts.length === 0 && (
        <div className="empty-state">
          <p>You haven't written any posts yet.</p>
          <Link to="/create" className="btn btn-primary">
            Write your first post
          </Link>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="blog-grid">
          {posts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBlogs;
