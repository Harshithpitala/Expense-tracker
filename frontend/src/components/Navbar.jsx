import React from 'react';

const Navbar = ({ toggleMobileMenu, isMobileOpen }) => {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'User' };

  return (
    <header className="app-navbar">
      <div className="navbar-left">
        <button
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          {isMobileOpen ? '✕' : '☰'}
        </button>
        <div className="navbar-greeting">
          <h3>Welcome back, <span className="highlight-name">{user.name}</span></h3>
          <p className="navbar-subtitle">Here is your financial snapshot</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="user-badge">
          <div className="avatar-circle">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <span className="user-name-text">{user.name}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;