// src/components/Navbar.jsx
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirect to login page after logging out
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#2c3e50', color: 'white' }}>
      <h2><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>LabTrack</Link></h2>
      
    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
      {user ? (
        <>
          <span style={{ color: '#f1c40f' }}>Welcome, {user.name}</span>
      
          <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
      
          {/* Conditionally render the Add Equipment link for Admins ONLY */}
          {user.role === 'admin' && (
            <Link to="/add-equipment" style={{ color: '#2ecc71', textDecoration: 'none', fontWeight: 'bold' }}>+ Add Equipment</Link>
          )}

          <button onClick={handleLogout} style={{ padding: '5px 10px', cursor: 'pointer', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px' }}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
          <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link> 
        </>
      )}
    </div>
    </nav>
  );
};

export default Navbar;