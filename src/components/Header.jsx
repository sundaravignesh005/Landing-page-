import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-container">
            <img src="assets/logo.png" alt="ADISHTU Logo" className="logo-image" />
            <h2>ADISHTU</h2>
          </div>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><a href="#home" className="nav-link">HOME</a></li>
            <li><a href="#shop" className="nav-link">SHOP</a></li>
            <li><a href="#about" className="nav-link">ABOUT</a></li>
            <li><a href="#blogs" className="nav-link">BLOGS</a></li>
            <li><a href="#contact" className="nav-link">CONTACT</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <button className="btn btn-secondary">Log in</button>
          <button className="btn btn-primary">Cart</button>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMenu}>
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
    </header>
  );
};

export default Header;

