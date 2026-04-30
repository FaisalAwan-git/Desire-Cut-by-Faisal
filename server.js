import express from 'express';
import cors from 'cors';
import fs from 'fs';

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = './data.json';

// Initialize data file with seed data if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  const seedData = {
    users: [
      { id: '1', name: 'Admin', email: 'admin@example.com', password: 'password', role: 'admin' },
      { id: '2', name: 'Barber Faisal', email: 'faisal@example.com', password: 'password', role: 'barber' }
    ],
    appointments: [],
    contacts: []
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(seedData, null, 2));
}

/** Read all data from JSON file */
const getData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

/** Persist data to JSON file */
const saveData = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

/** Strip password from user object before sending to client */
const sanitizeUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });

/** Convert stored appointment date/time into a comparable local Date object */
const getAppointmentDateTime = (date, time) => new Date(`${date}T${time}:00`);


// ─── Auth ────────────────────────────────────────────────────────────────────

app.post('/api/signup', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const data = getData();
  if (data.users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'User already exists with this email' });
  }

  const newUser = { id: Date.now().toString(), name, email, password, role: role || 'user' };
  data.users.push(newUser);
  saveData(data);

  res.json({ message: 'User created successfully', user: sanitizeUser(newUser) });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const data = getData();
  const user = data.users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid email or password' });

  res.json({ message: 'Login successful', user: sanitizeUser(user) });
});


// ─── Users ───────────────────────────────────────────────────────────────────

app.get('/api/users', (req, res) => {
  const data = getData();
  res.json(data.users.map(sanitizeUser));
});

app.get('/api/users/barbers', (req, res) => {
  const data = getData();
  const barbers = data.users
    .filter(u => u.role === 'barber')
    .map(u => ({ id: u.id, name: u.name }));
  res.json(barbers);
});

app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const data = getData();
  const index = data.users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ error: 'User not found' });

  // Prevent deleting admin accounts
  if (data.users[index].role === 'admin') {
    return res.status(403).json({ error: 'Cannot delete admin accounts' });
  }

  data.users.splice(index, 1);
  saveData(data);
  res.json({ message: 'User deleted successfully' });
});


// ─── Appointments ────────────────────────────────────────────────────────────

app.get('/api/appointments', (req, res) => {
  const { userId, role } = req.query;
  const data = getData();

  let filtered = data.appointments;
  if (role === 'user') {
    filtered = filtered.filter(a => a.userId === userId);
  } else if (role === 'barber') {
    filtered = filtered.filter(a => a.barberId === userId);
  }

  // Enrich with user/barber names
  const enriched = filtered.map(a => {
    const user = data.users.find(u => u.id === a.userId);
    const barber = data.users.find(u => u.id === a.barberId);
    return { ...a, userName: user?.name || 'Unknown', barberName: barber?.name || 'Unknown' };
  });

  res.json(enriched);
});

app.post('/api/appointments', (req, res) => {
  const { userId, barberId, date, time } = req.body;
  if (!userId || !barberId || !date || !time) {
    return res.status(400).json({ error: 'All fields are required (userId, barberId, date, time)' });
  }

  const data = getData();

  // Check for duplicate booking in same slot
  const isDuplicate = data.appointments.some(
    a => a.barberId === barberId && a.date === date && a.time === time
      && (a.status === 'pending' || a.status === 'confirmed')
  );
  if (isDuplicate) {
    return res.status(400).json({ error: 'This time slot is already booked' });
  }

  const appointment = {
    id: Date.now().toString(),
    userId,
    barberId,
    date,
    time,
    status: 'pending'
  };

  data.appointments.push(appointment);
  saveData(data);
  res.json({ message: 'Appointment created successfully', appointment });
});

app.put('/api/appointments/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['pending', 'confirmed', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  const data = getData();
  const appointment = data.appointments.find(a => a.id === id);
  if (!appointment) return res.status(404).json({ error: 'Appointment not found' });

  if (status === 'confirmed' && getAppointmentDateTime(appointment.date, appointment.time) < new Date()) {
    return res.status(400).json({ error: 'Past appointments cannot be approved' });
  }

  appointment.status = status;
  saveData(data);
  res.json({ message: 'Status updated successfully', appointment });
});


// ─── Contacts ────────────────────────────────────────────────────────────────

app.post('/api/contacts', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const data = getData();
  if (!data.contacts) data.contacts = [];

  const contact = {
    id: Date.now().toString(),
    name,
    email,
    message,
    date: new Date().toISOString(),
    read: false
  };

  data.contacts.push(contact);
  saveData(data);
  res.json({ message: 'Message sent successfully', contact });
});

app.get('/api/contacts', (req, res) => {
  const data = getData();
  res.json(data.contacts || []);
});


// ─── Start ───────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
