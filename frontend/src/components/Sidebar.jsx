import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = ({ isMobileOpen, closeMobileMenu }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className={`app-sidebar ${isMobileOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand">
        <h2 className="brand-name">ExpenseFlow</h2>
        <span className="brand-tag">Expense Tracker</span>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          onClick={closeMobileMenu}
        >
          <span className="nav-icon">📊</span>
          <span className="nav-label">Dashboard</span>
        </NavLink>

        <NavLink
          to="/expenses"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          onClick={closeMobileMenu}
        >
          <span className="nav-icon">💳</span>
          <span className="nav-label">Expenses</span>
        </NavLink>

        <NavLink
          to="/add-expense"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          onClick={closeMobileMenu}
        >
          <span className="nav-icon">➕</span>
          <span className="nav-label">Add Expense</span>
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          onClick={closeMobileMenu}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn-logout">
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;