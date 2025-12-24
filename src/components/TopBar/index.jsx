import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function TopBar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleAuthClick = () => {
    if (user) {
      onLogout && onLogout();
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  const handleTitleClick = () => {
    navigate("/"); 
  };

  const handleHiClick = () => {
    if (user && user._id) {
      navigate(`/user/${user._id}`); 
    }
  };

  return (
    <AppBar position="absolute">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          color="inherit"
          onClick={handleTitleClick}
          sx={{ cursor: "pointer" }}
        >
          AT314's Photo Sharing App
        </Typography>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {user && (
            <Typography
              variant="subtitle1"
              color="inherit"
              onClick={handleHiClick}
              sx={{ cursor: "pointer" }}
            >
              Hi, {user.first_name}
            </Typography>
          )}
          <Button color="inherit" onClick={handleAuthClick}>
            {user ? "Logout" : "Login"}
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
