import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <div
      style={{
        height: "70px",
        background: "#ffffff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 30px",
        boxShadow: "0 2px 10px rgba(0,0,0,.08)",
      }}
    >
      <h2 style={{ color: "#1e3a8a" }}>
        Employee Management System
      </h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <FaBell size={20} color="#1e3a8a" />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaUserCircle size={32} color="#2563eb" />
          <span>Admin</span>
        </div>
      </div>
    </div>
  );
}