// src/pages/Home.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ textAlign: 'center', marginTop: '40px', padding: '0 20px' }}>
      <h1 style={{ fontSize: '3rem', color: '#2c3e50', marginBottom: '10px' }}>
        Welcome to LabTrack
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#7f8c8d', maxWidth: '600px', margin: '0 auto 30px' }}>
        A secure, role-based asset management system designed to streamline the checkout process for college laboratory equipment.
      </p>

      {/* Feature Cards */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
        <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px', width: '250px', background: '#fcfcfc' }}>
          <h3 style={{ color: '#2980b9' }}>Real-Time Inventory</h3>
          <p style={{ color: '#555', fontSize: '0.9rem' }}>Track the exact stock levels of oscilloscopes, microcontrollers, and hardware in real-time.</p>
        </div>
        <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px', width: '250px', background: '#fcfcfc' }}>
          <h3 style={{ color: '#27ae60' }}>Role-Based Access</h3>
          <p style={{ color: '#555', fontSize: '0.9rem' }}>Dedicated views and permissions for Students and Administrators to maintain data integrity.</p>
        </div>
      </div>

      {/* Call to Action Buttons */}
      <div>
        {user ? (
          <Link to="/dashboard" style={{
            padding: '12px 24px', background: '#34495e', color: 'white', 
            textDecoration: 'none', borderRadius: '5px', fontSize: '1.1rem', fontWeight: 'bold'
          }}>
            Go to Your Dashboard
          </Link>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <Link to="/register" style={{
              padding: '12px 24px', background: '#27ae60', color: 'white', 
              textDecoration: 'none', borderRadius: '5px', fontSize: '1.1rem', fontWeight: 'bold'
            }}>
              Register as Student
            </Link>
            <Link to="/login" style={{
              padding: '12px 24px', background: '#2980b9', color: 'white', 
              textDecoration: 'none', borderRadius: '5px', fontSize: '1.1rem', fontWeight: 'bold'
            }}>
              Login to LabTrack
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;