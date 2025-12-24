import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, CardContent, Typography, Divider, Button, TextField } from "@mui/material";
import axios from "axios";
import "./styles.css";

function formatDate(dateString) {
  return new Date(dateString).toLocaleString();
}

function AddComment({ photoId, onNewComment }) {
  const [commentText, setCommentText] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!commentText.trim()) {
      setError("Comment cannot be empty");
      return;
    }

    try {
      const currentUser = JSON.parse(localStorage.getItem("user"));
      if (!currentUser || !currentUser._id) {
        setError("User not found in localStorage");
        return;
      }

      const response = await axios.post(
        `http://localhost:8081/api/photo/commentsOfPhoto/${photoId}`,
        {
          comment: commentText,
          user_id: currentUser._id
        }
      );
      onNewComment(response.data);
      setCommentText("");
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Error adding comment");
    }
  };

  return (
    <div style={{ marginTop: "1em" }}>
      <TextField
        label="Add a comment"
        variant="outlined"
        size="small"
        fullWidth
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        sx={{ mt: 1 }}
      >
        Post
      </Button>
      {error && (
        <Typography variant="body2" color="error" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}
    </div>
  );
}

function UserPhotos() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8081/api/photo/photosOfUser/${userId}`
        );
        setPhotos(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching photos");
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, [userId]);

  const handleNewComment = (photoId, comment) => {
    setPhotos((prevPhotos) =>
      prevPhotos.map((p) =>
        p._id === photoId ? { ...p, comments: [...p.comments, comment] } : p
      )
    );
  };

  if (loading) {
    return <Typography variant="body1" sx={{ m: 2 }}>Loading photos...</Typography>;
  }

  if (error) {
    return <Typography variant="body1" sx={{ m: 2, color: "red" }}>{error}</Typography>;
  }

  if (photos.length === 0) {
    return (
      <Typography variant="body1" sx={{ m: 2 }}>
        No photos available for this user.
      </Typography>
    );
  }

  const photo = photos[currentIndex];
  const imgSrc = `http://localhost:8081/images/${photo.file_name}`;

  return (
    <div>
      <Button
        variant="contained"
        color="primary"
        sx={{ m: 2 }}
        onClick={() => navigate(-1)}
      >
        Back
      </Button>
      
      <Card sx={{ margin: 2, padding: 1 }}>
        <CardContent sx={{ p: 1 }}>
          <img
            src={imgSrc}
            alt={photo.file_name}
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "80vh",
              objectFit: "contain",
              borderRadius: "10px",
              display: "block",
              marginBottom: "0.5em",
            }}
          />
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", marginBottom: "1em" }}
          >
            Uploaded: {formatDate(photo.date_time)}
          </Typography>

          <Divider />
          <Typography variant="subtitle1" sx={{ mt: 1 }}>Comments:</Typography>
          {photo.comments && photo.comments.length > 0 ? (
            photo.comments.map((comment) => (
              <div key={comment._id} style={{ marginTop: "0.5em" }}>
                <Typography variant="body2">
                  <Link to={comment.user ? `/photos/${comment.user._id}` : "#"}>
                    {comment.user
                      ? `${comment.user.first_name} ${comment.user.last_name}`
                      : "Unknown User"}
                  </Link>
                  : {comment.comment}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatDate(comment.date_time)}
                </Typography>
              </div>
            ))
          ) : (
            <Typography variant="body2" sx={{ mt: 1 }}>No comments yet.</Typography>
          )}

          <AddComment
            photoId={photo._id}
            onNewComment={(comment) => handleNewComment(photo._id, comment)}
          />

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1em" }}>
            <Button
              variant="outlined"
              onClick={() => setCurrentIndex((i) => Math.max(i - 1, 0))}
              disabled={currentIndex === 0}
            >
              Prev
            </Button>
            <Button
              variant="outlined"
              onClick={() => setCurrentIndex((i) => Math.min(i + 1, photos.length - 1))}
              disabled={currentIndex === photos.length - 1}
            >
              Next
            </Button>
            
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default UserPhotos;
