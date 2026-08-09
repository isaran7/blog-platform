import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import postService from '../services/postService';
import useAuth from '../hooks/useAuth';
import PostForm from '../components/PostForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const EditBlog = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPost = async () => {
      try {
        const data = await postService.getPostById(id);

        if (data.author?._id !== user?._id) {
          setError('You are not authorized to edit this post');
          setLoading(false);
          return;
        }

        setPost(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Post not found');
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, [id, user]);

  const handleSubmit = async (postData) => {
    setError('');
    try {
      const updated = await postService.updatePost(id, postData);
      navigate(`/blogs/${updated._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post');
      throw err;
    }
  };

  if (loading) return <LoadingSpinner label="Loading post..." />;
  if (error) return <div className="container"><ErrorMessage message={error} /></div>;
  if (!post) return null;

  return (
    <div className="container form-page">
      <h1>Edit Blog Post</h1>
      <PostForm initialData={post} onSubmit={handleSubmit} submitLabel="Save Changes" />
    </div>
  );
};

export default EditBlog;
