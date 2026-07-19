import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserPlus,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar() {
  const menuStyle = ({ isActive }: { isActive: boolean }) => ({
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "14px 18px",
    marginBottom: "10px",
    borderRadius: "10px",
    textDecoration: "none",
    color: "#ffffff",
    background: isActive ? "#2563eb" : "transparent",
    transition: "0.3s",
    fontWeight: 500,
    fontSize: "16px",
  });

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: "linear-gradient(180deg,#1e3a8a,#2563eb)",
        position: "fixed",
        left: 0,
        top: 0,
        color: "white",
        padding: "25px",
        boxShadow: "5px 0 15px rgba(0,0,0,.15)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "35px",
          letterSpacing: "1px",
        }}
      >
        EMS Admin
      </h2>

      <NavLink to="/dashboard" style={menuStyle}>
        <FaTachometerAlt />
        Dashboard
      </NavLink>

      <NavLink to="/dashboard/employees" style={menuStyle}>
        <FaUsers />
        Employee List
      </NavLink>

      <NavLink to="/dashboard/add" style={menuStyle}>
        <FaUserPlus />
        Add Employee
      </NavLink>

      <NavLink to="/dashboard/Settings" style={menuStyle}>
        <FaCog />
        Settings
      </NavLink>

      <div style={{ position: "absolute", bottom: "30px", width: "210px" }}>
        <NavLink to="/" style={menuStyle}>
          <FaSignOutAlt />
          Logout
        </NavLink>
      </div>
    </div>
  );
}