import api from './api';

const getComments = async (postId) => {
  const { data } = await api.get(`/posts/${postId}/comments`);
  return data.data.comments;
};

const addComment = async (postId, content) => {
  const { data } = await api.post(`/posts/${postId}/comments`, { content });
  return data.data.comment;
};

const deleteComment = async (commentId) => {
  const { data } = await api.delete(`/comments/${commentId}`);
  return data;
};

export default { getComments, addComment, deleteComment };
