import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="brand">adishtu</div>
        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="mailto:hello@adishtu.com">hello@adishtu.com</a>
        </div>
        <div className="copyright">© {year} adishtu</div>
      </div>
    </footer>
  );
}


