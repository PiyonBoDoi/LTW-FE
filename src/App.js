
import "./App.css";
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Grid, Paper, Toolbar } from "@mui/material";

import TopBar from "./components/TopBar";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import UserDetailPage from "./components/UserDetail/page"; 
import UserPhotos from "./components/UserPhotos";

function App() {
  const [user, setUser] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setSelectedUserId(userData._id); 
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setSelectedUserId(null);
  };

  return (
    <Router>
      <TopBar user={user} onLogout={handleLogout} />
      <Toolbar />

      <Routes>
        <Route
          path="/login"
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/register"
          element={!user ? <Register onRegister={handleLogin} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/photos/:userId"
          element={<UserPhotos />}
        />
        <Route
          path="/user/:userId"
          element={<UserDetailPage currentUser={user} />} 
        />
        <Route
          path="/"
          element={
            user ? (
              <Grid container spacing={2} style={{ padding: 16 }}>
                <Grid item sm={3}>
                  <UserList onSelectUser={setSelectedUserId} />
                </Grid>
                <Grid item sm={9}>
                  {selectedUserId ? (
                    <UserDetail userId={selectedUserId} />
                  ) : (
                    <Paper style={{ padding: 16 }}>
                      <Home user={user} />
                    </Paper>
                  )}
                </Grid>
              </Grid>
            ) : (
              <Home user={user} />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
