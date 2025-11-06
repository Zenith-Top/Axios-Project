import React from "react";
import { Link } from "react-router-dom";
import "../Nav/Nav.css";
import { useState } from "react";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="nav">
        <div className="logo">
          <h1>Code/Acc</h1>
        </div>

        <div
          className="menu"
          onClick={() => {
            setMenuOpen(!menuOpen);
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className="navlinks">
          <ul className={menuOpen ? "open" : ""}>
            <li>
              <Link to="/Home">Home</Link>
            </li>
            <li>
              <Link to="/Login">Sign In</Link>
            </li>
            <li>
              <Link to="/Users">Users</Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Nav;
