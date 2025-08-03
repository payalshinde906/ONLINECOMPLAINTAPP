// src/components/AdminDashboard.js
import React, { useEffect, useState } from 'react';
import API from '../api';

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchComplaints = async () => {
    const res = await API.get(`/complaints/admin?status=${statusFilter}`);
    setComplaints(res.data);
  };

  useEffect(() => {
    fetchComplaints();
  }, [statusFilter]);

  const updateStatus = async (id, newStatus) => {
    await API.put(`/complaints/${id}/status`, { status: newStatus });
    fetchComplaints(); // Refresh list
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Admin Dashboard</h2>
      <label>Filter by Status: </label>
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <table border="1" cellPadding="10" style={{ marginTop: '20px' }}>
        <thead>
          <tr>
            <th>User</th>
            <th>Title</th>
            <th>Status</th>
            <th>Description</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.user.username}</td>
              <td>{c.title}</td>
              <td>{c.status}</td>
              <td>{c.description}</td>
              <td>
                <select
                  value={c.status}
                  onChange={(e) => updateStatus(c._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
