import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { FiHome, FiBook, FiUser, FiLogOut, FiUsers, FiPlus } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          <FiBook className="brand-icon" />
          <span>iSkillspot</span>
        </Link>

        <div className="navbar-menu">
          <Link to="/dashboard" className="navbar-link">
            <FiHome /> Dashboard
          </Link>
          <Link to="/courses" className="navbar-link">
            <FiBook /> Courses
          </Link>
          
          {(user.role === 'instructor' || user.role === 'admin') && (
            <Link to="/courses/new" className="navbar-link">
              <FiPlus /> Create Course
            </Link>
          )}

          {user.role === 'admin' && (
            <Link to="/users" className="navbar-link">
              <FiUsers /> Users
            </Link>
          )}

          <Link to="/profile" className="navbar-link">
            <FiUser /> Profile
          </Link>

          <button onClick={handleLogout} className="navbar-link logout-btn">
            <FiLogOut /> Logout
          </button>
        </div>

        <div className="navbar-user">
          <span className="user-name">{user.name}</span>
          <span className="user-role">{user.role}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


