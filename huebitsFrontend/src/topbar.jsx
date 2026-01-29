import { NavLink, useNavigate } from "react-router-dom";
import "./TopBar.css";

const TopBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear auth data if any
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="topbar">
      <h2 className="logo">SoilMoni</h2>

      <nav className="nav-links">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          History
        </NavLink>

        <NavLink
          to="/anylatics"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          Analytics
        </NavLink>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default TopBar;
