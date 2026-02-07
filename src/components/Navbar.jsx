import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">Hope<span>Fund</span></div>
        <ul className={`nav-menu ${open ? 'active' : ''}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#causes">Causes</a></li>
          <li><a href="#campaigns">Campaigns</a></li>
          <li><a href="#donate">Donate</a></li>
        </ul>
        <button className="donate-btn">Donate Now</button>
        <button className="menu-btn" onClick={() => setOpen(!open)}>☰</button>
      </div>
    </nav>
  );
}
