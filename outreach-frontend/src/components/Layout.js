import React, { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  IconButton,
  Switch,
  Divider,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import ListAltIcon from "@mui/icons-material/ListAlt";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import { logout } from "../api/placementApi";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(true);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background: dark ? "#1d1d1d" : "#f4f6fc",
        transition: "0.3s",
      }}
    >
      {/* SIDEBAR */}
      <Box
        sx={{
          width: open ? 180 : 60, // smaller width
          background: dark ? "#141414" : "#ffffff",
          color: dark ? "#eee" : "#333",
          boxShadow: "2px 0 12px rgba(0,0,0,0.08)",
          transition: "0.3s",
          p: 1.5,
        }}
      >
        {/* Toggle button */}
        <IconButton onClick={() => setOpen(!open)} sx={{ mb: 1 }}>
          <MenuIcon sx={{ fontSize: 22, color: dark ? "#eee" : "#333" }} />
        </IconButton>

        {/* Sidebar buttons (reduced size) */}
        <Button
          fullWidth
          startIcon={<HomeIcon sx={{ fontSize: 20 }} />}
          onClick={() => navigate("/home")}
          sx={{
            justifyContent: open ? "flex-start" : "center",
            mb: 0.5,
            fontSize: "13px",
            color: dark ? "#eee" : "#333",
            py: 0.7,
          }}
        >
          {open && "Dashboard"}
        </Button>

        <Button
          fullWidth
          startIcon={<AddCircleIcon sx={{ fontSize: 20 }} />}
          onClick={() => navigate("/home")}
          sx={{
            justifyContent: open ? "flex-start" : "center",
            mb: 0.5,
            fontSize: "13px",
            color: dark ? "#eee" : "#333",
            py: 0.7,
          }}
        >
          {open && "Create Placement"}
        </Button>

        <Button
          fullWidth
          startIcon={<ListAltIcon sx={{ fontSize: 20 }} />}
          onClick={() => navigate("/placements")}
          sx={{
            justifyContent: open ? "flex-start" : "center",
            fontSize: "13px",
            color: dark ? "#eee" : "#333",
            py: 0.7,
          }}
        >
          {open && "View Placements"}
        </Button>

        <Divider sx={{ my: 1.5 }} />

        <Button
          fullWidth
          startIcon={<LogoutIcon sx={{ fontSize: 20 }} />}
          color="error"
          onClick={async () => {
            await logout();
            navigate("/");
          }}
          sx={{
            justifyContent: open ? "flex-start" : "center",
            mt: 1,
            fontSize: "13px",
            py: 0.7,
          }}
        >
          {open && "Logout"}
        </Button>
      </Box>

      {/* MAIN CONTENT AREA */}
      <Box
        sx={{
          flexGrow: 1,
          p: 2, // reduced padding
          transition: "0.3s",
        }}
      >
        {/* NAVBAR */}
        <Box
          sx={{
            background: dark ? "#222" : "#fff",
            boxShadow: "0 1px 5px rgba(0,0,0,0.1)",
            p: 1.5,
            borderRadius: 2,
            mb: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              fontSize: "18px", // reduced
              background: "linear-gradient(90deg,#4e54c8,#8f94fb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Outreach Admin Dashboard
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography sx={{ fontSize: "13px" }}>
              {dark ? "Dark" : "Light"} Mode
            </Typography>
            <Switch
              size="small"
              checked={dark}
              onChange={() => setDark(!dark)}
            />

            <Avatar sx={{ bgcolor: "#4e54c8", width: 32, height: 32, fontSize: 14 }}>
              A
            </Avatar>
          </Box>
        </Box>

        {/* PAGE CONTENT */}
        {children}
      </Box>
    </Box>
  );
}
