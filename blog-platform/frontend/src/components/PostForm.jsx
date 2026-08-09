import { useState } from 'react';

const PostForm = ({ initialData = {}, onSubmit, submitLabel = 'Publish Post' }) => {
  const [form, setForm] = useState({
    title: initialData.title || '',
    content: initialData.content || '',
    image: initialData.image || '',
    category: initialData.category || 'General',
    tags: initialData.tags ? initialData.tags.join(', ') : '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.content.trim()) newErrors.content = 'Content is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        title: form.title.trim(),
        content: form.content.trim(),
        image: form.image.trim(),
        category: form.category.trim() || 'General',
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" type="text" value={form.title} onChange={handleChange} placeholder="An interesting title" />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={10}
          value={form.content}
          onChange={handleChange}
          placeholder="Write your blog content here..."
        />
        {errors.content && <span className="field-error">{errors.content}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="image">Image URL (optional)</label>
          <input id="image" name="image" type="text" value={form.image} onChange={handleChange} placeholder="https://..." />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input id="category" name="category" type="text" value={form.category} onChange={handleChange} placeholder="e.g. Web Development" />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="tags">Tags (comma separated)</label>
        <input id="tags" name="tags" type="text" value={form.tags} onChange={handleChange} placeholder="react, mongodb, api" />
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
};

export default PostForm;
