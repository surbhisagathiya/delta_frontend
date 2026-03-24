import { AppBar, Toolbar, Typography, Box, Button, Chip } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../reducer/authSlice";

const Header = () => {
  const [time, setTime] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour12: false,
        }),
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const isConnected = false; // later connect to websocket

  const handleLogout = () => {
    dispatch(logout()); // clear redux + localStorage
    navigate("/login"); // redirect to login
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        width: "100%",
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "grey.800",
      }}
    >
      <Toolbar
        sx={{
          minHeight: 60,
          px: 3,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* LEFT - LOGO */}
        <Typography variant="h6" fontWeight={600} color="text.primary">
          DELTA DEPENDENT ALGO
        </Typography>

        {/* RIGHT SIDE */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              STATUS:
            </Typography>

            <Chip
              label={isConnected ? "CONNECTED" : "DISCONNECTED"}
              size="small"
              color={isConnected ? "success" : "error"}
              variant="filled"
            />
          </Box>

          <Typography variant="body2" color="text.secondary">
            TIME: {time}
          </Typography>

          <Button variant="outlined" size="small">
            Refresh
          </Button>

          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
