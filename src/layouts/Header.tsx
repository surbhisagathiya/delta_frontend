import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Chip,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  IconButton,
} from "@mui/material";
import { useEffect, useState, type MouseEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../reducer/authSlice";
import { getMe } from "../reducer/userSlice";
import { AccountCircle, Key, Logout, Menu as MenuIcon } from "@mui/icons-material";

const Header = () => {
  const [time, setTime] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dispatch = useDispatch<any>();
  const navigate = useNavigate();

  const { user } = useSelector((state: any) => state.user);

  const isConnected = false; // later connect to websocket
  const avatarLetter = user?.name?.charAt(0).toUpperCase() || "D";

  // Fetch user
  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  // Clock
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-IN", { hour12: false }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Menu handlers
  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
    handleMenuClose();
  };
  const handleChangePassword = () => {
    navigate("/change-password");
    handleMenuClose();
  };

  return (
    <AppBar
      position="static"
      elevation={1}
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
          px: { xs: 1, sm: 3 }, // responsive padding
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* LEFT - LOGO */}
        <Typography
          variant="h6"
          fontWeight={600}
          color="text.primary"
          sx={{ fontSize: { xs: 16, sm: 20 }, flexShrink: 0 }}
        >
          DELTA DEPENDENT ALGO
        </Typography>

        {/* MOBILE MENU BUTTON */}
        <IconButton
          sx={{ display: { xs: "flex", sm: "none" } }}
          color="inherit"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <MenuIcon />
        </IconButton>

        {/* RIGHT SIDE - DESKTOP */}
        <Box
          sx={{
            display: { xs: mobileMenuOpen ? "flex" : "none", sm: "flex" },
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            gap: { xs: 1, sm: 3 },
          }}
        >
          {/* STATUS */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              STATUS:
            </Typography>
            <Chip
              label={isConnected ? "CONNECTED" : "DISCONNECTED"}
              size="small"
              color={isConnected ? "success" : "error"}
              variant="filled"
            />
          </Box>

          {/* TIME */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            TIME: {time}
          </Typography>

          {/* AVATAR */}
          <Box>
            <Avatar
              sx={{
                height: 36,
                width: 36,
                bgcolor: "primary.main",
                cursor: "pointer",
              }}
              onClick={handleMenuOpen}
            >
              {avatarLetter}
            </Avatar>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              sx={{ mt: 1 }}
            >
              <MenuItem disabled>
                <ListItemIcon>
                  <AccountCircle fontSize="small" />
                </ListItemIcon>
                {user?.name || "User"} <br /> {user?.email}
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleChangePassword}>
                <ListItemIcon>
                  <Key fontSize="small" />
                </ListItemIcon>
                Change Password
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <Logout fontSize="small" color="error" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;