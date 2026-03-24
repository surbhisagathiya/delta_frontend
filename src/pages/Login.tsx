import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Avatar,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../reducer/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // Dispatch the thunk to call backend login API
    await dispatch(loginUser(email, password) as any);

    // If login is successful, navigate to dashboard
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "background.default",
      }}
    >
      <Paper
        sx={{
          p: 4,
          width: 360,
          borderRadius: 3,
          boxShadow: 6,
        }}
      >
        {/* Logo / Title */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            mb: 3,
          }}
        >
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 56,
              height: 56,
              mb: 1,
              fontSize: 24,
            }}
          >
            D
          </Avatar>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, letterSpacing: 1.2 }}
          >
            DELTA DEPENDENT ALGO
          </Typography>
        </Box>

        {/* Login Form */}
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2, py: 1.5, fontWeight: 600 }}
          onClick={handleLogin}
        >
          Login
        </Button>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2, textAlign: "center" }}
        >
          Use admin@yopmail.com / Admin@123 for testing
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;