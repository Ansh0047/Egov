const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  // Auth
  register: async (data) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  login: async (data) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Requests
  createRequest: async (data, token) => {
    const res = await fetch(`${API_BASE_URL}/requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getMyRequests: async (token) => {
    const res = await fetch(`${API_BASE_URL}/requests/my-requests`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  getRequestById: async (id, token) => {
    const res = await fetch(`${API_BASE_URL}/requests/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  addComment: async (id, comment, token) => {
    const res = await fetch(`${API_BASE_URL}/requests/${id}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ comment })
    });
    return res.json();
  },

  deleteRequest: async (id, token) => {
    const res = await fetch(`${API_BASE_URL}/requests/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  // Admin
  getAllUsers: async (token) => {
    const res = await fetch(`${API_BASE_URL}/admin/users`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  getAllRequests: async (token) => {
    const res = await fetch(`${API_BASE_URL}/admin/requests`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  getStats: async (token) => {
    const res = await fetch(`${API_BASE_URL}/admin/stats`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  updateRequestStatus: async (id, status, token) => {
    const res = await fetch(`${API_BASE_URL}/admin/requests/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  deleteUser: async (id, token) => {
    const res = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  updateUserRole: async (id, role, token) => {
    const res = await fetch(`${API_BASE_URL}/admin/users/${id}/role`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ role })
    });
    return res.json();
  }
};
