import { useState } from "react";
import {
  FaBuilding,
  FaEnvelope,
  FaPalette,
  FaUserShield,
  FaBell,
  FaSave,
} from "react-icons/fa";

export default function Settings() {
  const [company, setCompany] = useState("Employee Management System");
  const [email, setEmail] = useState("admin@gmail.com");
  const [theme, setTheme] = useState("Blue");
  const [notifications, setNotifications] = useState(true);

  return (
    <div>
      <h1
        style={{
          color: "#1e3a8a",
          marginBottom: "25px",
        }}
      >
        ⚙️ System Settings
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "25px",
        }}
      >
        {/* Left Card */}
        <div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 8px 20px rgba(0,0,0,.08)",
          }}
        >
          <h2 style={{ color: "#2563eb", marginBottom: "20px" }}>
            Company Information
          </h2>

          <div style={{ marginBottom: "20px" }}>
            <label>
              <FaBuilding /> Company Name
            </label>

            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>
              <FaEnvelope /> Admin Email
            </label>

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>
              <FaPalette /> Theme
            </label>

            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              style={inputStyle}
            >
              <option>Blue</option>
              <option>Dark</option>
              <option>Light</option>
            </select>
          </div>

          <button
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "14px 24px",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            <FaSave /> Save Changes
          </button>
        </div>

        {/* Right Panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,.08)",
            }}
          >
            <img
              src="https://ui-avatars.com/api/?name=Admin&background=2563eb&color=fff&size=120"
              alt="Admin"
              style={{
                borderRadius: "50%",
                marginBottom: "15px",
              }}
            />

            <h2>Administrator</h2>

            <p style={{ color: "#666" }}>
              System Administrator
            </p>

            <FaUserShield
              size={45}
              color="#2563eb"
            />
          </div>

          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 8px 20px rgba(0,0,0,.08)",
            }}
          >
            <h3 style={{ color: "#2563eb" }}>
              <FaBell /> Notifications
            </h3>

            <label
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "20px",
              }}
            >
              Enable Notifications

              <input
                type="checkbox"
                checked={notifications}
                onChange={() =>
                  setNotifications(!notifications)
                }
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  fontSize: "15px",
  outline: "none",
};