// src/components/MyComplaints.js
import React, { useEffect, useState } from 'react';
import API from '../api';

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await API.get('/complaints/my');
      setComplaints(res.data);
    };
    fetchData();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Complaints</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Description</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.title}</td>
              <td>{c.status}</td>
              <td>{c.description}</td>
              <td>{new Date(c.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyComplaints;
