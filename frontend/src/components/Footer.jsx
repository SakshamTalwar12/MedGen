import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>MediChat AI</h3>
            <p>Simplifying medical discharge summaries with AI technology</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/chat">Start Chat</a></li>
              <li><a href="/knowledge">Knowledge Hub</a></li>
              <li><a href="/about">About Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/hipaa">HIPAA Compliance</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@medichatai.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 MediChat AI. All rights reserved.</p>
          <p className="disclaimer">This tool is for educational purposes only and should not replace professional medical advice.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;