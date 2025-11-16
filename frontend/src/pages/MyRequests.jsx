import React, { useState, useEffect } from 'react';
import { api } from '../api';

const MyRequests = () => {
  const token = localStorage.getItem('token');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.getMyRequests(token);
      setRequests(res.requests || []);
    } catch (err) {
      setError('Failed to fetch requests');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRequest = async (id) => {
    if (window.confirm('Are you sure you want to delete this request?')) {
      try {
        await api.deleteRequest(id, token);
        setRequests(requests.filter(req => req._id !== id));
        setSelectedRequest(null);
      } catch (err) {
        setError('Failed to delete request');
      }
    }
  };

  const handleAddComment = async (requestId) => {
    if (!newComment.trim()) return;

    try {
      const res = await api.addComment(requestId, newComment, token);
      setNewComment('');
      setSelectedRequest(res.request);
      setRequests(requests.map(req => req._id === requestId ? res.request : req));
    } catch (err) {
      setError('Failed to add comment');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="my-requests-container">
      <h1>My Requests</h1>
      {error && <div className="error-message">{error}</div>}

      <div className="requests-list">
        {requests.length === 0 ? (
          <p>No requests yet. <a href="/create-request">Create one</a></p>
        ) : (
          requests.map(req => (
            <div key={req._id} className="request-card">
              <h3>{req.title}</h3>
              <p><strong>Service:</strong> {req.serviceType}</p>
              <p><strong>Status:</strong> <span className={`status ${req.status}`}>{req.status}</span></p>
              <p><strong>Created:</strong> {new Date(req.createdAt).toLocaleDateString()}</p>
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedRequest(req)}
              >
                View Details
              </button>
            </div>
          ))
        )}
      </div>

      {selectedRequest && (
        <div className="request-details">
          <div className="details-card">
            <button className="close-btn" onClick={() => setSelectedRequest(null)}>×</button>
            <h2>{selectedRequest.title}</h2>
            <p><strong>Service Type:</strong> {selectedRequest.serviceType}</p>
            <p><strong>Description:</strong> {selectedRequest.description}</p>
            <p><strong>Status:</strong> <span className={`status ${selectedRequest.status}`}>{selectedRequest.status}</span></p>
            <p><strong>Created:</strong> {new Date(selectedRequest.createdAt).toLocaleDateString()}</p>

            <div className="comments-section">
              <h3>Comments</h3>
              {selectedRequest.comments.length === 0 ? (
                <p>No comments yet</p>
              ) : (
                selectedRequest.comments.map((comment, idx) => (
                  <div key={idx} className="comment">
                    <strong>{comment.userId?.name || 'Unknown'}:</strong>
                    <p>{comment.comment}</p>
                    <small>{new Date(comment.createdAt).toLocaleDateString()}</small>
                  </div>
                ))
              )}

              <div className="add-comment">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  rows="3"
                />
                <button
                  className="btn btn-primary"
                  onClick={() => handleAddComment(selectedRequest._id)}
                >
                  Add Comment
                </button>
              </div>
            </div>

            <button
              className="btn btn-danger"
              onClick={() => handleDeleteRequest(selectedRequest._id)}
            >
              Delete Request
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRequests;
