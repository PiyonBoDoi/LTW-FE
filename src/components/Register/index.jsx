import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    login_name: "",
    password: "",
    confirmPassword: "",
    first_name: "",
    last_name: "",
    location: "",
    description: "",
    occupation: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    const { login_name, password, confirmPassword, first_name, last_name } = form;
    if (!login_name || !password || !confirmPassword || !first_name || !last_name) {
      setError("Missing required information");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    try {
      const response = await fetch("http://localhost:8081/api/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        const msg = await response.text();
        setError(msg);
        return;
      }
      setSuccess("Registration successful!");
      setForm({
        login_name: "",
        password: "",
        confirmPassword: "",
        first_name: "",
        last_name: "",
        location: "",
        description: "",
        occupation: "",
      });
      setTimeout(() => navigate("/login"), 1000);
    } catch {
      setError("Server error");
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
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>Register</h2>

        <input
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Login name *"
          value={form.login_name}
          onChange={(e) => setForm({ ...form, login_name: e.target.value })}
        />

        <input
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="First name *"
          value={form.first_name}
          onChange={(e) => setForm({ ...form, first_name: e.target.value })}
        />

        <input
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Last name *"
          value={form.last_name}
          onChange={(e) => setForm({ ...form, last_name: e.target.value })}
        />

        <input
          type="password"
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Password *"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          type="password"
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Confirm password *"
          value={form.confirmPassword}
          onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
        />

        <input
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <input
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          placeholder="Occupation"
          value={form.occupation}
          onChange={(e) => setForm({ ...form, occupation: e.target.value })}
        />

        <button
          onClick={handleRegister}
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
          Register
        </button>

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
        {success && <p style={{ color: "green", textAlign: "center" }}>{success}</p>}
      </div>
    </div>
  );
}

export default Register;