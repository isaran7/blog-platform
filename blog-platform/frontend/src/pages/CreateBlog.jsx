import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import postService from '../services/postService';
import PostForm from '../components/PostForm';
import ErrorMessage from '../components/ErrorMessage';

const CreateBlog = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (postData) => {
    setError('');
    try {
      const post = await postService.createPost(postData);
      navigate(`/blogs/${post._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
      throw err;
    }
  };

  return (
    <div className="container form-page">
      <h1>Create a New Blog Post</h1>
      <ErrorMessage message={error} />
      <PostForm onSubmit={handleSubmit} submitLabel="Publish Post" />
    </div>
  );
};

export default CreateBlog;
