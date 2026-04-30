import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';

const TIME_SLOTS = [
  { value: '09:00', label: '09:00 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '13:00', label: '01:00 PM' },
  { value: '14:00', label: '02:00 PM' },
  { value: '15:00', label: '03:00 PM' },
  { value: '16:00', label: '04:00 PM' },
  { value: '17:00', label: '05:00 PM' },
  { value: '18:00', label: '06:00 PM' },
  { value: '19:00', label: '07:00 PM' },
  { value: '20:00', label: '08:00 PM' },
];

const getAppointmentDateTime = (date, time) => new Date(`${date}T${time}:00`);

const Appointments = ({ user }) => {
  const [appointments, setAppointments] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const [newAppt, setNewAppt] = useState({ barberId: '', date: '', time: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchAppointments = useCallback(async () => {
    try {
      const data = await api.getAppointments(user.id, user.role);
      setAppointments(data);
    } catch (err) {
      console.error('Failed to fetch appointments:', err.message);
    }
  }, [user]);

  const fetchBarbers = useCallback(async () => {
    try {
      const data = await api.getBarbers();
      setBarbers(data);
      if (data.length > 0 && !newAppt.barberId) {
        setNewAppt(prev => ({ ...prev, barberId: data[0].id }));
      }
    } catch (err) {
      console.error('Failed to fetch barbers:', err.message);
    }
  }, [newAppt.barberId]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchAppointments();
    if (user.role === 'user' || user.role === 'admin') {
      fetchBarbers();
    }
  }, [user, navigate, fetchAppointments, fetchBarbers]);

  const handleBook = async (e) => {
    e.preventDefault();

    const selectedDateTime = getAppointmentDateTime(newAppt.date, newAppt.time);
    if (selectedDateTime < new Date()) {
      alert('Cannot book appointments in the past. Please select a future date and time.');
      return;
    }

    setLoading(true);
    try {
      await api.createAppointment(user.id, newAppt.barberId, newAppt.date, newAppt.time);
      fetchAppointments();
      setNewAppt(prev => ({ ...prev, date: '', time: '' }));
    } catch (err) {
      alert(err.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.updateAppointmentStatus(id, status);
      fetchAppointments();
    } catch (err) {
      console.error('Failed to update status:', err.message);
      alert(err.message || 'Failed to update appointment status');
    }
  };

  return (
    <div className="page appointments-page">
      <h2>Appointments Dashboard</h2>
      <p>Welcome, {user?.name} ({user?.role})</p>

      {user?.role === 'user' && (
        <div className="booking-section">
          <h3>Book New Appointment</h3>
          <form className="booking-form" onSubmit={handleBook}>
            <div className="form-group">
              <label>Select Barber</label>
              <select 
                value={newAppt.barberId} 
                onChange={e => setNewAppt({ ...newAppt, barberId: e.target.value })}
                required
              >
                <option value="">-- Choose Barber --</option>
                {barbers.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                required 
                min={new Date().toISOString().split('T')[0]}
                value={newAppt.date} 
                onChange={e => setNewAppt({ ...newAppt, date: e.target.value })} 
              />
            </div>
            <div className="form-group">
              <label>Time Slot (1 Hour)</label>
              <select 
                required 
                value={newAppt.time} 
                onChange={e => setNewAppt({ ...newAppt, time: e.target.value })} 
              >
                <option value="">-- Select Time Slot --</option>
                {TIME_SLOTS.map(slot => (
                  <option key={slot.value} value={slot.value}>{slot.label}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Booking...' : 'Book Now'}
            </button>
          </form>
        </div>
      )}

      <div className="appointments-list">
        <h3>Your Upcoming Appointments</h3>
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                {user?.role !== 'user' && <th>Customer</th>}
                {user?.role !== 'barber' && <th>Barber</th>}
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                {(user?.role === 'barber' || user?.role === 'user') && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => {
                const isPastAppointment = getAppointmentDateTime(a.date, a.time) < new Date();

                return (
                  <tr key={a.id}>
                    {user?.role !== 'user' && <td>{a.userName}</td>}
                    {user?.role !== 'barber' && <td>{a.barberName}</td>}
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td><span className={`status ${a.status}`}>{a.status}</span></td>
                    {(user?.role === 'barber' || user?.role === 'user') && (
                      <td className="actions-cell">
                        {user?.role === 'barber' && a.status === 'pending' && !isPastAppointment && (
                          <button className="btn btn-sm btn-primary" onClick={() => updateStatus(a.id, 'confirmed')}>
                            Approve
                          </button>
                        )}
                        {(a.status === 'pending' || a.status === 'confirmed') && (
                          <button className="btn btn-sm btn-danger" onClick={() => updateStatus(a.id, 'cancelled')}>
                            Cancel
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                )})}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Appointments;
