import React, { useState, useEffect } from "react";
import { getBlogs, searchBlogs } from "../services/BlogService";
import { Link } from "react-router-dom";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getBlogs().then(response => setBlogs(response.data));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (search.trim() === '') {
      // If search is empty, load all blogs
      getBlogs().then(response => setBlogs(response.data));
    } else {
      const response = await searchBlogs(search);
      setBlogs(response.data);
    }
  };

  return (
    <div className="container mt-4">
      <h1>All Blogs</h1>

      <form className="d-flex mb-3" onSubmit={handleSearch}>
        <input
          type="search"
          className="form-control me-2"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn btn-outline-success">Search</button>
      </form>

      <Link to="/create" className="btn btn-primary mb-3">Create New Blog</Link>

      {blogs.map(blog => (
        <div key={blog._id} className="card mb-2">
          <div className="card-body">
            <h5 className="card-title">{blog.title}</h5>
            <p className="card-text">{blog.description}</p>
            <Link to={`/blogs/${blog._id}`} className="btn btn-sm btn-outline-primary">View Details</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
