import React, { useState } from "react";

import {
  Link,
} from "react-router-dom";

function Navbar() {

  const [menuOpen, setMenuOpen] =
    useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}

      <h2 className="logo">
        🎓 Student App
      </h2>

      {/* Hamburger Icon */}

      <div
        className="menu-icon"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        ☰
      </div>

      {/* Nav Links */}

      <div
        className={
          menuOpen
            ? "nav-links active"
            : "nav-links"
        }
      >

        <Link to="/">
          👨‍🎓 Students
        </Link>

        <Link to="/favourites">
          ❤️ Favourites
        </Link>

        <Link to="/contact">
          📩 Contact
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;