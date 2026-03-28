import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn, setCurrentUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event?.preventDefault();

    try {
      const response = await axios.get("http://localhost:3000/users");
      const user = response.data.find(
        (u) => u.email === email && u.password === password,
      );

      if (user) {
        setIsLoggedIn(true);
        setCurrentUser(user);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", JSON.stringify(user));
        navigate(user.role === "Admin" ? "/admin" : "/beranda");
      } else {
        setError("Email atau password tidak valid.");
      }
    } catch (err) {
      setError("Login gagal diproses.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #fff6f6 0%, #f6f8ff 42%, #eef2ff 100%)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        py: { xs: 3, md: 5 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 18% 22%, rgba(225,34,38,0.12), transparent 24%), radial-gradient(circle at 82% 12%, rgba(16,32,94,0.12), transparent 20%), linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0))",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="md"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 560,
            mx: "auto",
          }}
        >
          <Card
            elevation={0}
            sx={{
              borderRadius: "36px",
              p: { xs: 3, md: 4.5 },
              bgcolor: "rgba(255,255,255,0.96)",
              border: "1px solid rgba(15, 23, 42, 0.06)",
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
            }}
          >
            <Box component="form" onSubmit={handleLogin} sx={{ width: "100%" }}>
              <Stack spacing={3}>
                <Box>
                  <Typography
                    sx={{
                      color: "#e12226",
                      fontSize: { xs: "2.1rem", md: "2.6rem" },
                      fontWeight: 900,
                      fontStyle: "italic",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    E-commerce Pulse
                  </Typography>
                  <Typography
                    sx={{
                      mt: 2,
                      color: "#0f2154",
                      fontSize: { xs: "1.8rem", md: "2.2rem" },
                      fontWeight: 900,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    Masuk ke akunmu
                  </Typography>
                  <Typography sx={{ mt: 1, color: "#667085", lineHeight: 1.7 }}>
                    Gunakan email dan password yang sudah terdaftar.
                  </Typography>
                </Box>

                {error && <Alert severity="error">{error}</Alert>}

                <TextField
                  fullWidth
                  label="Email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "18px",
                      bgcolor: "#fff",
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "18px",
                      bgcolor: "#fff",
                    },
                  }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    py: 1.7,
                    borderRadius: "999px",
                    bgcolor: "#e12226",
                    fontSize: "1rem",
                    fontWeight: 800,
                    boxShadow: "0 14px 30px rgba(225, 34, 38, 0.22)",
                    "&:hover": {
                      bgcolor: "#c4191d",
                      boxShadow: "0 16px 34px rgba(196, 25, 29, 0.24)",
                    },
                  }}
                >
                  Masuk Sekarang
                </Button>
              </Stack>
            </Box>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;
