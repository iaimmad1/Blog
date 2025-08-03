import React, { useEffect } from "react";
import { getBlogsById, updateBlog } from "../services/BlogService";
import { useNavigate, useParams } from "react-router-dom";

export default function EditBlog() {
  const [form, setForm] = React.useState({
    title: '',
    description: '',
    tags: ''
  });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    getBlogsById(id).then(response => {
      const blog = response.data;
      setForm({
        title: blog.title,
        description: blog.description,
        tags: blog.tags.join(', ')
      });
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const blogData = {
      title: form.title,
      description: form.description,
      tags: form.tags.split(',').map(tag => tag.trim())
    };
    await updateBlog(id, blogData);
    navigate('/');
  };

  return (
    <div className="container mt-4">
      <h1>Edit Blog</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            onChange={handleChange}
            value={form.title}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            name="description"
            onChange={handleChange}
            value={form.description}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Tags</label>
          <textarea
            className="form-control"
            name="tags"
            onChange={handleChange}
            value={form.tags}
          />
        </div>
        <button type="submit" className="btn btn-primary">Update Blog</button>
      </form>
    </div>
  );
}
