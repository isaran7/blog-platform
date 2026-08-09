import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import postService from '../services/postService';
import BlogCard from '../components/BlogCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const AllBlogs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'latest';
  const page = Number(searchParams.get('page') || 1);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await postService.getPosts({ search, category, sort, page, limit: 9 });
      setPosts(data.posts);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, page]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, val]) => {
      if (val === undefined || val === null || val === '' || val === 'All') {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    });
    if (!('page' in updates)) next.delete('page');
    setSearchParams(next);
  };

  return (
    <div className="container blogs-page">
      <h1>All Blog Posts</h1>

      <div className="blogs-toolbar">
        <SearchBar initialValue={search} onSearch={(val) => updateParams({ search: val })} />
        <select value={sort} onChange={(e) => updateParams({ sort: e.target.value })} className="sort-select">
          <option value="latest">Latest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <CategoryFilter selected={category} onChange={(cat) => updateParams({ category: cat })} />

      {loading && <LoadingSpinner label="Loading posts..." />}
      {error && <ErrorMessage message={error} onRetry={loadPosts} />}

      {!loading && !error && posts.length === 0 && (
        <p className="empty-state">No posts found. Try a different search or category.</p>
      )}

      {!loading && !error && posts.length > 0 && (
        <>
          <p className="results-count">{total} post{total !== 1 ? 's' : ''} found</p>
          <div className="blog-grid">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>

          {pages > 1 && (
            <div className="pagination">
              <button disabled={page <= 1} onClick={() => updateParams({ page: page - 1 })} className="btn btn-outline btn-sm">
                Previous
              </button>
              <span>
                Page {page} of {pages}
              </span>
              <button disabled={page >= pages} onClick={() => updateParams({ page: page + 1 })} className="btn btn-outline btn-sm">
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AllBlogs;
