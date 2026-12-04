// src/components/AdminRoute.jsx
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  // If the user exists AND their role is 'admin', render the page.
  // Otherwise, kick them back to the dashboard.
  return (user && user.role === 'admin') ? children : <Navigate to="/dashboard" />;
};

export default AdminRoute;