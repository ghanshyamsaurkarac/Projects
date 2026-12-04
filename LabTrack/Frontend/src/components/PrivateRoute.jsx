// src/components/PrivateRoute.jsx
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  // If the user exists in context, render the requested page (children)
  // If not, instantly redirect them back to the login page
  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;