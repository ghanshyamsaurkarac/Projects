// src/pages/Dashboard.jsx
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [assets, setAssets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // A helper function to fetch fresh data so we can call it after every button click
  const fetchAllData = async () => {
    try {
      const assetRes = await axios.get('http://localhost:5000/api/assets');
      const transRes = await axios.get('http://localhost:5000/api/transactions');
      setAssets(assetRes.data);
      setTransactions(transRes.data);
    } catch (err) {
      console.error(err);
      showFeedback('error', 'Failed to fetch data from the server.');
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback({ type: '', message: '' }), 4000); // Clear after 4 seconds
  };

  // Student Action: Request Equipment
  const handleRequest = async (assetId) => {
    try {
      await axios.post('http://localhost:5000/api/transactions/request', { assetId });
      showFeedback('success', 'Request submitted successfully! Waiting for Admin approval.');
      fetchAllData(); // Refresh UI to show the new request
    } catch (err) {
      showFeedback('error', err.response?.data?.message || 'Failed to request asset');
    }
  };

  // Admin Action: Approve Request
  const handleApprove = async (transactionId) => {
    try {
      await axios.put(`http://localhost:5000/api/transactions/approve/${transactionId}`);
      showFeedback('success', 'Request approved! Inventory updated.');
      fetchAllData(); 
    } catch (err) {
      showFeedback('error', err.response?.data?.message || 'Approval failed');
    }
  };

  // Admin Action: Return Equipment
  const handleReturn = async (transactionId) => {
    try {
      await axios.put(`http://localhost:5000/api/transactions/return/${transactionId}`);
      showFeedback('success', 'Asset returned to inventory successfully.');
      fetchAllData();
    } catch (err) {
      showFeedback('error', err.response?.data?.message || 'Return failed');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Dashboard</h2>
      <p style={{ color: 'gray' }}>Logged in as: <strong>{user.name}</strong> ({user.role})</p>

      {/* Floating Feedback Banner */}
      {feedback.message && (
        <div style={{
          padding: '10px', marginBottom: '15px', borderRadius: '4px',
          background: feedback.type === 'success' ? '#d4edda' : '#f8d7da',
          color: feedback.type === 'success' ? '#155724' : '#721c24'
        }}>
          {feedback.message}
        </div>
      )}

      <hr style={{ margin: '20px 0' }} />

      {/* SECTION 1: ASSET INVENTORY */}
      <h3>Lab Equipment Inventory</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
        <thead>
          <tr style={{ background: '#2c3e50', color: 'white', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Equipment Name</th>
            <th style={{ padding: '10px' }}>Category</th>
            <th style={{ padding: '10px' }}>Stock Available</th>
            <th style={{ padding: '10px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset._id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{asset.name}</td>
              <td style={{ padding: '10px' }}>{asset.category}</td>
              <td style={{ padding: '10px', fontWeight: 'bold', color: asset.availableStock > 0 ? 'green' : 'red' }}>
                {asset.availableStock} / {asset.totalStock}
              </td>
              <td style={{ padding: '10px' }}>
                {user.role === 'student' ? (
                  <button 
                    onClick={() => handleRequest(asset._id)}
                    disabled={asset.availableStock <= 0}
                    style={{ padding: '5px 10px', background: asset.availableStock > 0 ? '#3498db' : '#bdc3c7', color: 'white', border: 'none', borderRadius: '3px', cursor: asset.availableStock > 0 ? 'pointer' : 'not-allowed' }}
                  >
                    {asset.availableStock > 0 ? 'Request' : 'Out of Stock'}
                  </button>
                ) : (
                  <span style={{ color: '#7f8c8d' }}>Admin View</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* SECTION 2: TRANSACTION HISTORY */}
      <h3>{user.role === 'admin' ? 'Manage Student Requests' : 'Your Request History'}</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#2c3e50', color: 'white', textAlign: 'left' }}>
            {user.role === 'admin' && <th style={{ padding: '10px' }}>Student Info</th>}
            <th style={{ padding: '10px' }}>Equipment</th>
            <th style={{ padding: '10px' }}>Status</th>
            <th style={{ padding: '10px' }}>Admin Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr key={txn._id} style={{ borderBottom: '1px solid #ddd' }}>
              {/* Only Admins see who made the request (via MongoDB .populate()) */}
              {user.role === 'admin' && (
                <td style={{ padding: '10px' }}>
                  {txn.student?.name} <br/>
                  <small style={{ color: 'gray' }}>{txn.student?.prn}</small>
                </td>
              )}
              
              <td style={{ padding: '10px' }}>{txn.asset?.name}</td>
              
              {/* Status Badge */}
              <td style={{ padding: '10px' }}>
                <span style={{
                  padding: '4px 8px', borderRadius: '12px', fontSize: '0.85em', color: 'white',
                  background: txn.status === 'Pending' ? '#f39c12' : txn.status === 'Approved' ? '#27ae60' : '#95a5a6'
                }}>
                  {txn.status}
                </span>
              </td>

              <td style={{ padding: '10px' }}>
                {user.role === 'admin' ? (
                  <>
                    {txn.status === 'Pending' && (
                      <button onClick={() => handleApprove(txn._id)} style={{ padding: '5px 10px', background: '#2ecc71', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }}>
                        Approve
                      </button>
                    )}
                    {txn.status === 'Approved' && (
                      <button onClick={() => handleReturn(txn._id)} style={{ padding: '5px 10px', background: '#34495e', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
                        Mark Returned
                      </button>
                    )}
                    {txn.status === 'Returned' && <span style={{ color: 'gray' }}>Completed</span>}
                  </>
                ) : (
                  <span style={{ color: '#7f8c8d' }}>None</span>
                )}
              </td>
            </tr>
          ))}
          {transactions.length === 0 && (
            <tr><td colSpan="4" style={{ padding: '20px', textAlign: 'center' }}>No requests found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;