import React, { useEffect, useState } from "react";
import { getBlogsById, deleteBlog } from "../services/BlogService";
import { useParams, useNavigate, Link } from "react-router-dom";
import CommentSection from "./CommentSection";

export default function BlogDetail() {
    const [blog, setBlog] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        getBlogsById(id).then(response => setBlog(response.data));
    }, [id]);

    if (!blog) {
        return <div className="container mt-4">Loading...</div>;
    }

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this blog?")) {
            await deleteBlog(id);
            navigate('/');
        }
    };

    return (
        <div className="container mt-4">
            <h1>{blog.title}</h1>
            <p>{blog.description}</p>

            {blog.tags?.length > 0 && (
                <div className="mb-2">
                    <strong>Tags:</strong> {blog.tags.join(', ')}
                </div>
            )}
            
            <div>
                <strong>Created At:</strong> {new Date(blog.createdAt).toLocaleString()}
            </div>

            <div className="container mt-3">
                <Link to={`/edit/${blog._id}`} className="btn btn-outline-primary me-2">
                    Edit
                </Link>

                <button onClick={handleDelete} className="btn btn-outline-danger">
                    Delete
                </button>
            </div>

            <CommentSection blogId={blog._id} />
        </div>
    );
}
