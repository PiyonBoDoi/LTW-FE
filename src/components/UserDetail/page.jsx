import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Button, CircularProgress, TextField } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function UserDetailPage({ currentUser }) {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [photoCount, setPhotoCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    first_name: "",
    last_name: "",
    location: "",
    occupation: "",
    description: "",
  });

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      setError(null);
      try {
        const userResponse = await axios.get(`http://localhost:8081/api/user/${userId}`);
        setUser(userResponse.data);
        setEditData({
          first_name: userResponse.data.first_name || "",
          last_name: userResponse.data.last_name || "",
          location: userResponse.data.location || "",
          occupation: userResponse.data.occupation || "",
          description: userResponse.data.description || "",
        });

        const photosResponse = await axios.get(`http://localhost:8081/api/photo/photosOfUser/${userId}`);
        setPhotoCount(photosResponse.data.length);

        const commentResponse = await axios.get(`http://localhost:8081/api/photo/commentCount/${userId}`);
        setCommentCount(commentResponse.data.commentCount);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Không thể lấy dữ liệu");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [userId]);

  const handleAddPhoto = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.onchange = async (e) => {
      if (!e.target.files.length) return;
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append("photo", file);
      formData.append("user_id", currentUser._id);
      try {
        const res = await fetch("http://localhost:8081/api/photo/new", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) throw new Error("Upload failed");
        await res.json();
        setPhotoCount((prev) => prev + 1);
        alert("Upload successful!");
      } catch (err) {
        console.error(err);
        alert("Failed to upload photo");
      }
    };
    fileInput.click();
  };

  const handleEditChange = (e) => {
    setEditData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveEdit = async () => {
    try {
      const res = await axios.put(`http://localhost:8081/api/user/update/${user._id}`, editData);
      setUser(res.data);
      setEditMode(false);
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <CircularProgress sx={{ display: "block", mx: "auto", mt: 4 }} />;
  if (error) return <Typography color="error" sx={{ textAlign: "center", mt: 4 }}>{error}</Typography>;
  if (!user) return <Typography sx={{ textAlign: "center", mt: 4 }}>User not found</Typography>;

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 6, px: 2 }}>
      <Paper elevation={8} sx={{ maxWidth: 600, width: "100%", p: 4, borderRadius: 3, background: "linear-gradient(to bottom right, #f0f0f0, #d9d9d9)" }}>
        <Typography variant="h4" sx={{ textAlign: "center", mb: 2 }}>
          {user.first_name} {user.last_name}
        </Typography>
        {!editMode ? (
          <>
            <Typography sx={{ mb: 1 }}>Location: {user.location || "-"}</Typography>
            <Typography sx={{ mb: 1 }}>Occupation: {user.occupation || "-"}</Typography>
            <Typography sx={{ mb: 1 }}>Number of photos: {photoCount}</Typography>
            <Typography sx={{ mb: 2 }}>Number of comments: {commentCount}</Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Description: <span dangerouslySetInnerHTML={{ __html: user.description || "-" }} />
            </Typography>
          </>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
            <TextField label="First Name" name="first_name" value={editData.first_name} onChange={handleEditChange} />
            <TextField label="Last Name" name="last_name" value={editData.last_name} onChange={handleEditChange} />
            <TextField label="Location" name="location" value={editData.location} onChange={handleEditChange} />
            <TextField label="Occupation" name="occupation" value={editData.occupation} onChange={handleEditChange} />
            <TextField label="Description" name="description" value={editData.description} onChange={handleEditChange} multiline rows={3} />
            <Button variant="contained" color="primary" onClick={handleSaveEdit}>Save Changes</Button>
            <Button variant="outlined" color="secondary" onClick={() => setEditMode(false)}>Cancel</Button>
          </Box>
        )}

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2 }}>
          <Button variant="outlined" component={Link} to={`/photos/${user._id}`}>
            View Photos
          </Button>
          {currentUser && currentUser._id === user._id && (
            <Button variant="contained" color="primary" onClick={handleAddPhoto}>
              Add Photo
            </Button>
          )}
          {currentUser && currentUser._id === user._id && !editMode && (
            <Button variant="outlined" color="secondary" onClick={() => setEditMode(true)}>
              Edit Profile
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
}

export default UserDetailPage;
