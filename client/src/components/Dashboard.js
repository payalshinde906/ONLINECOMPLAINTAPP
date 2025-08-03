import React, { useEffect, useState } from 'react';
import API from '../api';

const Dashboard = () => {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get('/dashboard'); // Change to your actual endpoint
        setMessage(res.data.message || 'Welcome to the dashboard!');
      } catch (err) {
        console.error('Error:', err);
        setMessage(err.response?.data?.msg || 'Unauthorized. Please login again.');
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '32px', color: '#1976d2' }}>Dashboard</h1>
      <p style={{ marginTop: '10px' }}>{message}</p>
    </div>
  );
};

export default Dashboard;
