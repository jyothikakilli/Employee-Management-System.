import { useNavigate } from "react-router-dom";
import { useState } from "react";
import background from "../assets/background.jpg";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundImage: `linear-gradient(rgba(15,23,42,0.55), rgba(15,23,42,0.55)), url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "430px",
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "60px" }}>👥</div>

          <h1
            style={{
              color: "#1e3a8a",
              fontSize: "34px",
              marginTop: "10px",
              marginBottom: "8px",
              fontWeight: "700",
            }}
          >
            Employee Management System
          </h1>

          <p
            style={{
              color: "#64748b",
              marginBottom: "35px",
              fontSize: "16px",
            }}
          >
            Welcome Back 👋
          </p>
        </div>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "18px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "16px",
            color: "#111827",
            background: "#ffffff",
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "16px",
            color: "#111827",
            background: "#ffffff",
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "25px",
            fontSize: "14px",
          }}
        >
          <label style={{ color: "#334155" }}>
            <input type="checkbox" /> Remember Me
          </label>

          <a
            href="#"
            style={{
              color: "#2563eb",
              textDecoration: "none",
            }}
          >
            Forgot Password?
          </a>
        </div>

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "15px",
            background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "18px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Login
        </button>

        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#64748b",
            fontSize: "14px",
          }}
        >
          © 2026 Employee Management System
        </div>
      </div>
    </div>
  );
}