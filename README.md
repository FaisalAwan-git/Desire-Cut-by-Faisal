# ✂️ Desire Cut by Faisal

**Premium Men's Grooming & Barbershop Management System**

A full-stack web application for managing barber appointments, built with React + Vite (frontend) and Express.js (backend).

---

## 🚀 Features

### 👤 User (Customer)
- Sign up and log in
- Browse available barbers
- Book appointments with preferred barber, date, and time slot
- View upcoming appointments
- Cancel pending or confirmed appointments

### 💈 Barber
- View all assigned appointments
- Approve pending appointments
- Cancel appointments
- View all registered users

### 🛡️ Admin
- Add new barbers to the system
- Remove existing barbers
- View all barbers
- Full appointment oversight

---

## 🛠️ Tech Stack

| Layer      | Technology                    |
|------------|-------------------------------|
| Frontend   | React 19, React Router v7     |
| Bundler    | Vite 8                        |
| Backend    | Express.js 5                  |
| Database   | JSON file (`data.json`)       |
| Icons      | Lucide React                  |
| Styling    | Vanilla CSS (dark theme)      |

---

## 📦 Installation

```bash
# Clone the repository
git clone <repo-url>
cd desire-cut-by-faisal

# Install dependencies
npm install
```

---

## ▶️ Running the App

You need **two terminals** to run both the backend API server and the frontend dev server.

**Terminal 1 – Backend API:**
```bash
npm run server
```
Starts the Express server at `http://localhost:3000`.

**Terminal 2 – Frontend Dev Server:**
```bash
npm run dev
```
Starts the Vite dev server at `http://localhost:5173` with API proxy to backend.

---

## 🔑 Default Accounts

| Role   | Email                 | Password   |
|--------|-----------------------|------------|
| Admin  | admin@example.com     | password   |
| Barber | faisal@example.com    | password   |

> New user accounts can be created via the Sign Up page.  
> New barber accounts are created from the Admin Panel.

---

## 📁 Project Structure

```
desire-cut-by-faisal/
├── public/              # Static assets (hero.png, faisal.png, favicon)
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx   # Role-aware navigation bar
│   │   └── Footer.jsx   # Site footer
│   ├── pages/           # Page components
│   │   ├── Home.jsx     # Landing page with hero, services, testimonials
│   │   ├── Contact.jsx  # Contact information & form
│   │   ├── Login.jsx    # User login
│   │   ├── SignUp.jsx   # User registration
│   │   ├── Appointments.jsx  # Booking & appointment management
│   │   ├── Admin.jsx    # Admin dashboard (manage barbers)
│   │   └── UsersList.jsx     # Users list (barber view)
│   ├── utils/
│   │   └── api.js       # Centralized API utility
│   ├── App.jsx          # Root component with routing
│   ├── App.css          # Component & layout styles
│   ├── index.css        # Global base styles & design tokens
│   └── main.jsx         # React entry point
├── server.js            # Express.js backend API
├── data.json            # File-based data storage
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration with API proxy
└── package.json
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| POST   | `/api/signup`    | Register a new user  |
| POST   | `/api/login`     | Login with email/pw  |

### Users
| Method | Endpoint              | Description             |
|--------|-----------------------|-------------------------|
| GET    | `/api/users`          | Get all users (no pw)   |
| GET    | `/api/users/barbers`  | Get barbers list        |
| DELETE | `/api/users/:id`      | Delete a user by ID     |

### Appointments
| Method | Endpoint                         | Description              |
|--------|----------------------------------|--------------------------|
| GET    | `/api/appointments`              | Get appointments (filtered by role) |
| POST   | `/api/appointments`              | Create new appointment   |
| PUT    | `/api/appointments/:id/status`   | Update appointment status |

---

## 🎨 Design

- **Dark theme** with purple accent (`#c084fc`)
- **Inter** font from Google Fonts
- Responsive layout for mobile devices
- Smooth animations and hover effects
- Glassmorphism navbar with backdrop blur

---

## 📜 License

This project is for educational and personal use.

---

**Made with ❤️ by Faisal**
