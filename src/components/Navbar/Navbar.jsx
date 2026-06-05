import React, { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar container">
      <div className="navbar-logo content-layer">
        Elementum
      </div>
      
      <ul className={`navbar-links content-layer ${isOpen ? "active" : ""}`}>
        <li><a href="#home" className="active">Home</a></li>
        <li><a href="#studio">Studio</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#faqs">FAQs</a></li>
      </ul>

      <button 
        className={`menu-toggle content-layer ${isOpen ? "open" : ""}`} 
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>
    </nav>
  );
}
