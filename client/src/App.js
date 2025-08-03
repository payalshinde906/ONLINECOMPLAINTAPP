import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import AdminDashboard from './components/AdminDashboard';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ComplaintForm from './components/ComplaintForm';
import MyComplaints from './components/MyComplaints';
import ProtectedRoute from './components/ProtectedRoute';

const navLinkStyle = {
  color: '#0d6efd',             // Bootstrap blue
  textDecoration: 'none',
  fontWeight: 'bold',
  padding: '8px 12px',
  borderRadius: '5px',
  transition: 'background 0.3s',
};

const navLinkHoverStyle = {
  backgroundColor: '#cfe2ff',   // Light blue on hover
};

const App = () => {
  return (
    <Router>
      <nav
        style={{
          padding: '12px',
          background: '#e3f2fd',
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
        }}
      >
        <StyledNavLink to="/login">Login</StyledNavLink>
        <StyledNavLink to="/register">Register</StyledNavLink>
        <StyledNavLink to="/dashboard">Dashboard</StyledNavLink>
        <StyledNavLink to="/complaint">Submit Complaint</StyledNavLink>
        <StyledNavLink to="/my-complaints">My Complaints</StyledNavLink>
        <StyledNavLink to="/admin">Admin Dashboard</StyledNavLink> {/* ✅ Added */}
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/complaint"
          element={
            <ProtectedRoute>
              <ComplaintForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-complaints"
          element={
            <ProtectedRoute>
              <MyComplaints />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<h2 style={{ padding: '20px', color: 'red' }}>404 - Page not found</h2>} />
      </Routes>
    </Router>
  );
};

// Custom NavLink with hover effect
const StyledNavLink = ({ to, children }) => {
  const [hover, setHover] = React.useState(false);

  return (
    <Link
      to={to}
      style={{
        ...navLinkStyle,
        ...(hover ? navLinkHoverStyle : {}),
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
    </Link>
  );
};

export default App;
