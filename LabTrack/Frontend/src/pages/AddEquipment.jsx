// src/pages/AddEquipment.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddEquipment = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    totalStock: ''
  });
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    try {
      // Ensure totalStock is sent as a number
      const payload = {
        ...formData,
        totalStock: parseInt(formData.totalStock, 10)
      };

      await axios.post('http://localhost:5000/api/assets', payload);
      
      setFeedback({ type: 'success', message: 'Equipment added successfully!' });
      
      // Clear the form for the next entry
      setFormData({ name: '', category: '', totalStock: '' });

      // Optional: Redirect back to dashboard after 2 seconds
      setTimeout(() => navigate('/dashboard'), 2000);

    } catch (err) {
      setFeedback({ 
        type: 'error', 
        message: err.response?.data?.message || 'Failed to add equipment' 
      });
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Add New Lab Equipment</h2>
      <p style={{ color: 'gray', marginBottom: '20px' }}>Only Administrators can access this page.</p>

      {feedback.message && (
        <div style={{
          padding: '10px', marginBottom: '15px', borderRadius: '4px',
          background: feedback.type === 'success' ? '#d4edda' : '#f8d7da',
          color: feedback.type === 'success' ? '#155724' : '#721c24'
        }}>
          {feedback.message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label>Equipment Name (e.g., Multimeter)</label>
          <input 
            type="text" name="name" value={formData.name} onChange={handleChange} required 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div>
          <label>Category (e.g., Electronics, Hardware)</label>
          <input 
            type="text" name="category" value={formData.category} onChange={handleChange} required 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div>
          <label>Total Stock Quantity</label>
          <input 
            type="number" name="totalStock" value={formData.totalStock} onChange={handleChange} required min="1"
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px', background: '#8e44ad', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
          Save to Inventory
        </button>
      </form>
    </div>
  );
};

export default AddEquipment;