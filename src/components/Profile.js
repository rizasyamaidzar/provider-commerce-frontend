import React from "react";
import {
  Avatar,
  Box,
  Card,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const profileFields = (currentUser) => [
  { label: "Nama", value: currentUser?.name || "-" },
  { label: "Email", value: currentUser?.email || "-" },
  { label: "Role", value: currentUser?.role || "-" },
  { label: "Saldo", value: formatRupiah(currentUser?.balance) },
  { label: "Kuota Utama", value: `${currentUser?.package_amount || 0} GB` },
];

function Profile({ currentUser }) {
  const fields = profileFields(currentUser);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <Box>
            <Typography sx={{ color: "#e12226", fontWeight: 800 }}>
              Profil Saya
            </Typography>
          </Box>

          <Card
            elevation={0}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: "28px",
              boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
            }}
          >
            <Stack spacing={3}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems={{ xs: "flex-start", sm: "center" }}
              >
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    bgcolor: "#1c1d48",
                    fontSize: "2rem",
                    fontWeight: 800,
                  }}
                >
                  {currentUser?.name?.[0] || "U"}
                </Avatar>
                <Box>
                  <Typography
                    sx={{
                      color: "#0f2154",
                      fontSize: "2rem",
                      fontWeight: 900,
                    }}
                  >
                    {currentUser?.name}
                  </Typography>
                  <Typography sx={{ mt: 0.5, color: "#667085" }}>
                    {currentUser?.email}
                  </Typography>
                </Box>
              </Stack>

              <Grid container spacing={2.5}>
                {fields.map((field) => (
                  <Grid item xs={12} sm={6} key={field.label}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: "20px",
                        bgcolor: "#f8fafc",
                        border: "1px solid rgba(15, 23, 42, 0.06)",
                      }}
                    >
                      <Typography sx={{ color: "#667085", fontSize: "0.95rem" }}>
                        {field.label}
                      </Typography>
                      <Typography
                        sx={{
                          mt: 0.7,
                          color: "#0f2154",
                          fontSize: "1.2rem",
                          fontWeight: 800,
                        }}
                      >
                        {field.value}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
}

export default Profile;
