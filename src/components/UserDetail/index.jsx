import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Button, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import axios from "axios";

function UserDetail({ userId, isUserIdView }) {
  const [user, setUser] = useState(null);
  const [photoCount, setPhotoCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    const fetchUserData = async () => {
      setLoading(true);
      setError(null);
      try {
        const userResponse = await axios.get(`http://localhost:8081/api/user/${userId}`);
        setUser(userResponse.data);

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

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;
  if (!user) return <Typography>User not found</Typography>;

  return (
    <Card sx={{ margin: isUserIdView ? "auto" : 2, padding: 2 }}>
      <CardContent>
        {isUserIdView && (
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 1 }}>
            fe /user/:userId
          </Typography>
        )}
        <Typography variant="h5">
          {user.first_name} {user.last_name}
        </Typography>
        <Typography>Location: {user.location || "-"}</Typography>
        <Typography>Occupation: {user.occupation || "-"}</Typography>
        <Typography>Number of photos: {photoCount}</Typography>
        <Typography>Number of comments: {commentCount}</Typography>
        <Typography variant="body1">
          Description: <span dangerouslySetInnerHTML={{ __html: user.description || "-" }} />
        </Typography>
        <Button variant="outlined" sx={{ mt: 2 }} component={Link} to={`/photos/${user._id}`}>
          View Photos
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;
