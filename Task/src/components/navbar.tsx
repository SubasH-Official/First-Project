import React from "react";
import "./Navbar.css"; // import the CSS file

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">Codepaila</h1>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#members">Members</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
