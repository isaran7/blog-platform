import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import postService from '../services/postService';
import BlogCard from '../components/BlogCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const CATEGORIES = ['Web Development', 'Security', 'CSS', 'Backend', 'Database'];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHomeData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await postService.getPosts({ sort: 'latest', limit: 6 });
      setFeatured(data.posts.slice(0, 3));
      setLatest(data.posts.slice(0, 6));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Stories worth reading, written by real people.</h1>
          <p>Discover articles on web development, design, and technology — or share your own.</p>
          <div className="hero-actions">
            <Link to="/blogs" className="btn btn-primary btn-lg">
              Explore Blogs
            </Link>
            <Link to="/register" className="btn btn-outline btn-lg">
              Start Writing
            </Link>
          </div>
        </div>
      </section>

      <section className="container home-section">
        <div className="section-heading">
          <h2>Categories</h2>
        </div>
        <div className="category-chips">
          {CATEGORIES.map((cat) => (
            <Link key={cat} to={`/blogs?category=${encodeURIComponent(cat)}`} className="category-chip">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {loading && <LoadingSpinner label="Loading posts..." />}
      {error && <ErrorMessage message={error} onRetry={loadHomeData} />}

      {!loading && !error && (
        <>
          {featured.length > 0 && (
            <section className="container home-section">
              <div className="section-heading">
                <h2>Featured Posts</h2>
              </div>
              <div className="blog-grid">
                {featured.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
            </section>
          )}

          {latest.length > 0 && (
            <section className="container home-section">
              <div className="section-heading">
                <h2>Latest Posts</h2>
                <Link to="/blogs">View all →</Link>
              </div>
              <div className="blog-grid">
                {latest.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
            </section>
          )}

          {latest.length === 0 && (
            <section className="container home-section empty-state">
              <p>No posts yet. Be the first to publish one!</p>
              <Link to="/create" className="btn btn-primary">
                Create a Post
              </Link>
            </section>
          )}
        </>
      )}

      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Have something to say?</h2>
          <p>Join our community of writers and share your knowledge with the world.</p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
