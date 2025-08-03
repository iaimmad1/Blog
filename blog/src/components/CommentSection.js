import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CommentSection({ blogId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadComments = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/comments/${blogId}`);
      setComments(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load comments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (blogId) {
      loadComments();
    }
  }, [blogId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setSubmitting(true);
    setError(null);
    try {
      await axios.post(`/api/comments/${blogId}`, { text });
      setText('');
      loadComments();
    } catch (err) {
      console.error(err);
      setError("Failed to post comment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-4">
      <h5>Comments</h5>

      <form onSubmit={handleSubmit} className="mb-3">
        <textarea
          className="form-control mb-2"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-secondary" disabled={submitting}>
          {submitting ? "Posting..." : "Post Comment"}
        </button>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p>Loading comments...</p>
      ) : comments.length > 0 ? (
        comments.map(comment => (
          <div key={comment._id} className="border p-2 mb-2">
            <small>{new Date(comment.createdAt).toLocaleString()}</small>
            <p className="mb-0">{comment.text}</p>
          </div>
        ))
      ) : (
        <p>No comments yet.</p>
      )}
    </div>
  );
}
