import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer container" id="contact">
      {/* 4-column link grid */}
      <div className="footer-grid content-layer">
        {/* Column 1: Company */}
        <div className="footer-col">
          <h4 className="footer-title">Company</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#studio">Studio</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        {/* Column 2: Terms & Policies */}
        <div className="footer-col">
          <h4 className="footer-title">Terms &amp; Policies</h4>
          <ul className="footer-links">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms &amp; Conditions</a></li>
            <li><a href="#licenses">Licenses</a></li>
            <li><a href="#guidelines">Guidelines</a></li>
          </ul>
        </div>

        {/* Column 3: Follow Us */}
        <div className="footer-col">
          <h4 className="footer-title">Follow Us</h4>
          <ul className="footer-links">
            <li><a href="#instagram" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="#linkedin" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="#youtube" target="_blank" rel="noreferrer">YouTube</a></li>
            <li><a href="#twitter" target="_blank" rel="noreferrer">Twitter</a></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="footer-col">
          <h4 className="footer-title">Contact</h4>
          <ul className="footer-contact-info">
            <li>1898a Place de, STE</li>
            <li>20 Chicago, IL 43897</li>
            <li className="contact-spacer"></li>
            <li><a href="tel:+11234567890">(123) 456-789-1000</a></li>
            <li><a href="mailto:info@elementum.com">info@elementum.com</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright bar */}
      <div className="footer-bottom content-layer">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Elementum. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
