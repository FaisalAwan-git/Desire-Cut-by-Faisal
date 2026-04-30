import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo"><Link to="/">Desire Cut</Link></div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        {(!user || user.role === 'user') && <Link to="/contact">Contact</Link>}
        {user ? (
          <>
            {user.role === 'admin' && <Link to="/admin">Admin Panel</Link>}
            {user.role === 'barber' && <Link to="/users">Users</Link>}
            {(user.role === 'user' || user.role === 'barber') && <Link to="/appointments">Appointments</Link>}
            <button onClick={handleLogout} className="btn logout-btn">Logout ({user.name})</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn login-btn">Login</Link>
            <Link to="/signup" className="btn signup-btn">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
