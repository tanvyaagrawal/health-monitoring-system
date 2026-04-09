import React from "react";
import { NavLink } from "react-router-dom";
import "./NavBar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const logoutHandler = () => {
    localStorage.removeItem("authToken");
    navigate('/login');
  };

  return (
    <nav>
      <div className="nav-container">
        <NavLink to="/" className="nav-logo">
          <h2>Smart Health Monitoring System</h2>
        </NavLink>
        <div className="nav-links">
          <button onClick={logoutHandler} className="nav-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
