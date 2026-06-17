import { Link } from "react-router-dom";
import "./style/header.css";

import { useNavigate } from "react-router-dom";
import { logout } from "../utils/logout";
function Header({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(navigate);
  };

  const role = localStorage.getItem("role");
  return (
    <header className="header">
      {/* Left Side */}
      <div className="header-logo">
        <Link to="/" className="logo">
          <img src="/logo.png" alt="Logo" />
        </Link>
      </div>
      <div className="header-title">
        <h1>Maraki Restaurant Website</h1>
      </div>

      {/* Center Menu */}
      <div className="header-right">
        <div className="drop">
          <span>
            Home
            <img src="/arrowdrop.png" alt="" className="arrow" />
          </span>

          <div className="content">
            <Link to="/">Home</Link>
          </div>
        </div>

        <div className="drop">
          <span>
            Menu
            <img src="/arrowdrop.png" alt="" className="arrow" />
          </span>

          <div className="content">
            <Link to="/menu">All Menu</Link>
            <Link to="/menu1">Menu 1</Link>
            <Link to="/menu2">Menu 2</Link>
            <Link to="/menu3">Menu 3</Link>
          </div>
        </div>

        <div className="drop">
          <span>
            About
            <img src="/arrowdrop.png" alt="" className="arrow" />
          </span>

          <div className="content">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        {role === "admin" && (
          <div className="drop">
            <span>
              Management
              <img src="/arrowdrop.png" alt="" className="arrow" />
            </span>

            <div className="content">
              <Link to="/admin/customer">Customers</Link>
              <Link to="/admin/staff">Staff</Link>
              <Link to="/admin/ordermanag">OrderManag</Link>

              <Link to="/admin/menumanag">Menu Management</Link>
              <Link to="/waiter/table">Table</Link>
              <Link to="/waiter/payment">Payment</Link>
            </div>
          </div>
        )}

        {role === "waiter" && (
          <div className="drop">
            <span>
              Management
              <img src="/arrowdrop.png" alt="" className="arrow" />
            </span>

            <div className="content">
              <Link to="/waiter/table">Tables</Link>
              <Link to="/waiter/payment">Payments</Link>
            </div>
          </div>
        )}

        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
