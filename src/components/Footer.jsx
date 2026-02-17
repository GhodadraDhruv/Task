import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>Bytes<span>Bizz</span></h2>
            <p>Building high-performance React applications with clean architecture and modern UI.</p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/dashboard">Dashboard</a></li>
              <li><a href="/contact">Support</a></li>
            </ul>
          </div>
          
          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <div className="subscribe-box">
              <input type="email" placeholder="Enter email" />
              <button>Go</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} BytesBizz Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;