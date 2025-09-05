import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null); // user state
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  // Load user info from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user'); // remove user info
    setUser(null);
    navigate('/login'); // redirect to login
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🏥</span>
          MediChat AI
        </Link>

        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`} onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/chat" className={`nav-link ${isActive('/chat')}`} onClick={() => setIsMenuOpen(false)}>Chat</Link>
          <Link to="/knowledge" className={`nav-link ${isActive('/knowledge')}`} onClick={() => setIsMenuOpen(false)}>Knowledge Hub</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/settings" className={`nav-link ${isActive('/settings')}`} onClick={() => setIsMenuOpen(false)}>Settings</Link>

{user ? (
  <div className="nav-user">
    <span className="user-name">Hi, {user.name}</span>
    <button className="logout-btn" onClick={handleLogout}>Logout</button>
  </div>
) : (
  <Link to="/login" className="nav-link login-btn" onClick={() => setIsMenuOpen(false)}>Login</Link>
)}
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
