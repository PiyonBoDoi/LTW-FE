import React, { useState, useEffect } from "react";
import {
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
  Typography,
  Paper,
  TextField,
} from "@mui/material";

function UserList({ onSelectUser }) {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("http://localhost:8081/api/user/list");
        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.error || response.statusText || "Failed to fetch users");
        }
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err.message || "Không thể lấy danh sách user");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter((user) => {
      const fullName = `${user.first_name} ${user.last_name}`.toLowerCase();
      return fullName.includes(searchText.toLowerCase());
    });
    setFilteredUsers(filtered);

    if (filtered.length === 1) {
      onSelectUser(filtered[0]._id);
    }
  }, [searchText, users, onSelectUser]);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;
  if (!users.length) return <Typography>No users found</Typography>;

  return (
    <Paper style={{ padding: 16 }}>
      <Typography variant="subtitle1" gutterBottom>
        Search User
      </Typography>
      <TextField
        fullWidth
        size="small"
        variant="outlined"
        placeholder="Enter your friend's name..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ marginBottom: 16 }}
      />
      <List component="nav">
        {filteredUsers.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem button onClick={() => onSelectUser(user._id)}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
      <Typography variant="caption">
        Number of Users: {filteredUsers.length}
      </Typography>
    </Paper>
  );
}

export default UserList;
