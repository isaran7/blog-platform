import api from './api';

const getPosts = async (params = {}) => {
  const { data } = await api.get('/posts', { params });
  return data.data;
};

const getPostById = async (id) => {
  const { data } = await api.get(`/posts/${id}`);
  return data.data.post;
};

const createPost = async (postData) => {
  const { data } = await api.post('/posts', postData);
  return data.data.post;
};

const updatePost = async (id, postData) => {
  const { data } = await api.put(`/posts/${id}`, postData);
  return data.data.post;
};

const deletePost = async (id) => {
  const { data } = await api.delete(`/posts/${id}`);
  return data;
};

const getMyPosts = async () => {
  const { data } = await api.get('/posts/mine/all');
  return data.data.posts;
};

export default { getPosts, getPostById, createPost, updatePost, deletePost, getMyPosts };
