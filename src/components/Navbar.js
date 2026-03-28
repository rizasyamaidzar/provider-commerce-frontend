import React from "react";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { NavLink, Link, useNavigate } from "react-router-dom";

const customerPages = [
  { label: "Beranda", path: "/beranda" },
  { label: "Internet", path: "/packages" },
];

function Navbar({ currentUser, onLogout }) {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const navigate = useNavigate();
  const pages =
    currentUser?.role === "Admin"
      ? [{ label: "Admin", path: "/admin" }]
      : customerPages;

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleLogout = () => {
    onLogout?.();
    navigate("/");
    handleCloseUserMenu();
  };

  const handleOpenProfile = () => {
    navigate("/profile");
    handleCloseUserMenu();
  };

  const navLinkStyles = ({ isActive }) => ({
    color: isActive ? "#e12226" : "#22304a",
    borderBottom: isActive ? "3px solid #e12226" : "3px solid transparent",
    borderRadius: 0,
    fontSize: "1rem",
    fontWeight: 700,
    padding: "24px 12px 18px",
    margin: "0 6px",
    minWidth: "auto",
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#ffffff",
        color: "#12213f",
        borderBottom: "1px solid rgba(16, 24, 40, 0.08)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 88 }}>
          <Typography
            component="div"
            sx={{
              color: "#e12226",
              fontSize: { xs: "1.8rem", md: "2rem" },
              fontWeight: 800,
              fontStyle: "italic",
              letterSpacing: "-0.03em",
              mr: 5,
            }}
          >
            E-commerce Pulse
          </Typography>

          <Box sx={{ display: { xs: "flex", md: "none" }, flexGrow: 1 }}>
            <IconButton onClick={handleOpenNavMenu} color="inherit">
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
              transformOrigin={{ vertical: "top", horizontal: "left" }}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.path}
                  component={NavLink}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                >
                  {page.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              flexGrow: 1,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.path}
                component={NavLink}
                to={page.path}
                sx={navLinkStyles}
              >
                {page.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <IconButton
              component={Link}
              to="/history"
              sx={{ color: "#4b2130" }}
            >
              <ShoppingCartOutlinedIcon />
            </IconButton>
            <Tooltip title="Akun">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar sx={{ bgcolor: "#1c1d48", width: 42, height: 42 }}>
                  {currentUser?.name?.[0] || "U"}
                </Avatar>
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem onClick={handleOpenProfile}>Profil Saya</MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
