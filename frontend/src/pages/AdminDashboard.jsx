import React, { useState, useEffect } from 'react';
import { api } from '../api';

const AdminDashboard = () => {
  const token = localStorage.getItem('token');
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('stats');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, reqRes, usersRes] = await Promise.all([
        api.getStats(token),
        api.getAllRequests(token),
        api.getAllUsers(token)
      ]);

      setStats(statsRes.stats);
      setRequests(reqRes.requests || []);
      setUsers(usersRes.users || []);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (requestId) => {
    if (!newStatus) return;

    try {
      const res = await api.updateRequestStatus(requestId, newStatus, token);
      setRequests(requests.map(req => req._id === requestId ? res.request : req));
      setSelectedRequest(null);
      setNewStatus('');
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.deleteUser(userId, token);
        setUsers(users.filter(user => user._id !== userId));
      } catch (err) {
        setError('Failed to delete user');
      }
    }
  };

  const handleUpdateRole = async (userId, newRole) => {
    try {
      const res = await api.updateUserRole(userId, newRole, token);
      setUsers(users.map(user => user._id === userId ? res.user : user));
    } catch (err) {
      setError('Failed to update role');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      {error && <div className="error-message">{error}</div>}

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
        <button
          className={`tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('requests')}
        >
          Requests
        </button>
        <button
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
      </div>

      {activeTab === 'stats' && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Requests</h3>
            <p className="stat-number">{stats.totalRequests}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Requests</h3>
            <p className="stat-number">{stats.pendingRequests}</p>
          </div>
          <div className="stat-card">
            <h3>Completed Requests</h3>
            <p className="stat-number">{stats.completedRequests}</p>
          </div>
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="admin-requests">
          <h2>All Requests</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>User</th>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req._id}>
                    <td>{req.title}</td>
                    <td>{req.userId?.name}</td>
                    <td>{req.serviceType}</td>
                    <td><span className={`status ${req.status}`}>{req.status}</span></td>
                    <td>{new Date(req.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-small"
                        onClick={() => {
                          setSelectedRequest(req);
                          setNewStatus(req.status);
                        }}
                      >
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="admin-users">
          <h2>All Users</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <select
                        value={user.role}
                        onChange={(e) => handleUpdateRole(user._id, e.target.value)}
                      >
                        <option value="citizen">Citizen</option>
                        <option value="officer">Officer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-small"
                        onClick={() => handleDeleteUser(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedRequest && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedRequest(null)}>×</button>
            <h2>Update Request Status</h2>
            <p><strong>Request:</strong> {selectedRequest.title}</p>
            <div className="form-group">
              <label>New Status:</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => handleUpdateStatus(selectedRequest._id)}
            >
              Update
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
