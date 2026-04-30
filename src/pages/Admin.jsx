import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';

const Admin = ({ user }) => {
  const [barbers, setBarbers] = useState([]);
  const [newBarber, setNewBarber] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchBarbers = useCallback(async () => {
    try {
      const data = await api.getBarbers();
      setBarbers(data);
    } catch (err) {
      console.error('Failed to fetch barbers:', err.message);
    }
  }, []);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchBarbers();
  }, [user, navigate, fetchBarbers]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this barber?')) return;
    try {
      await api.deleteUser(id);
      fetchBarbers();
    } catch (err) {
      console.error('Failed to delete barber:', err.message);
    }
  };

  const handleAddBarber = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.signup(newBarber.name, newBarber.email, newBarber.password, 'barber');
      fetchBarbers();
      setNewBarber({ name: '', email: '', password: '' });
    } catch (err) {
      setError(err.message || 'Failed to create barber');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page admin-page">
      <h2>Admin Dashboard</h2>
      
      <div className="admin-grid">
        <div className="admin-section">
          <h3>Add New Barber</h3>
          {error && <p className="error">{error}</p>}
          <form className="admin-form" onSubmit={handleAddBarber}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                required 
                value={newBarber.name} 
                onChange={e => setNewBarber({ ...newBarber, name: e.target.value })} 
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                required 
                value={newBarber.email} 
                onChange={e => setNewBarber({ ...newBarber, email: e.target.value })} 
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                required 
                value={newBarber.password} 
                onChange={e => setNewBarber({ ...newBarber, password: e.target.value })} 
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Barber'}
            </button>
          </form>
        </div>

        <div className="admin-section">
          <h3>Current Barbers</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {barbers.map(b => (
                <tr key={b.id}>
                  <td>{b.name}</td>
                  <td>{b.id}</td>
                  <td>
                    <button onClick={() => handleDelete(b.id)} className="btn btn-sm btn-danger">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
