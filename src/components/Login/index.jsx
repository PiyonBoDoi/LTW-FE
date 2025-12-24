import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login({ onLogin }) {
  const [creds, setCreds] = useState({ login_name: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!creds.login_name || !creds.password) {
      setError("Please enter all information");
      return;
    }
    setError("");
    try {
      const response = await fetch("http://localhost:8081/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creds),
      });

      if (!response.ok) {
        setError("Incorrect username or password!");
        return;
      }

      const data = await response.json();

      onLogin && onLogin(data);
      localStorage.setItem("user", JSON.stringify(data));

      navigate("/");
    } catch {
      setError("Cannot connect to server!");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f2f5",
        padding: 20,
      }}
    >
      <div
        style={{
          padding: 30,
          borderRadius: 12,
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          backgroundColor: "#fff",
          width: 350,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>Login</h2>

        <input
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Login name"
          value={creds.login_name}
          onChange={(e) => setCreds({ ...creds, login_name: e.target.value })}
        />

        <input
          type="password"
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Password"
          value={creds.password}
          onChange={(e) => setCreds({ ...creds, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          style={{
            marginTop: 10,
            padding: 10,
            borderRadius: 6,
            border: "none",
            backgroundColor: "#1976d2",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <p style={{ textAlign: "center", marginTop: 15 }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#1976d2", textDecoration: "none" }}>
            Click here to register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;