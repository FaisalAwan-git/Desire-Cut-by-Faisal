/**
 * Centralized API utility for all server requests.
 * Uses relative paths so Vite's proxy handles routing to the backend.
 */

const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  };

  const res = await fetch(url, config);
  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.error || 'Something went wrong');
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  // Auth
  login: (email, password) =>
    request('/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  signup: (name, email, password, role = 'user') =>
    request('/signup', { method: 'POST', body: JSON.stringify({ name, email, password, role }) }),

  // Users
  getUsers: () => request('/users'),
  getBarbers: () => request('/users/barbers'),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),

  // Appointments
  getAppointments: (userId, role) =>
    request(`/appointments?userId=${userId}&role=${role}`),

  createAppointment: (userId, barberId, date, time) =>
    request('/appointments', { method: 'POST', body: JSON.stringify({ userId, barberId, date, time }) }),

  updateAppointmentStatus: (id, status) =>
    request(`/appointments/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),

  // Contacts
  getContacts: () => request('/contacts'),
  sendContact: (name, email, message) =>
    request('/contacts', { method: 'POST', body: JSON.stringify({ name, email, message }) }),
};
