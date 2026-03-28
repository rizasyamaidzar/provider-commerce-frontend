import React, { useEffect, useState } from "react";
import { Alert, Box, Container, Stack, Typography } from "@mui/material";
import axios from "axios";
import PackageListItem from "./PackageListItem";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await axios.get("http://localhost:3000/packages");
      setPackages(response.data);
    } catch (fetchError) {
      setError("Data paket gagal dimuat.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f7f9fc",
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={2.5}>
          <Box>
            <Typography sx={{ color: "#e11923", fontWeight: 800 }}>
              Internet Packages
            </Typography>
            <Typography
              sx={{
                mt: 0.8,
                color: "#111827",
                fontSize: { xs: "2rem", md: "2.6rem" },
                fontWeight: 900,
              }}
            >
              Pilih paket favoritmu
            </Typography>
          </Box>

          {error && <Alert severity="error">{error}</Alert>}

          <Stack spacing={2.25}>
            {packages.map((pkg, index) => (
              <PackageListItem
                key={pkg.id}
                pkg={pkg}
                badgeLabel="Promo berakhir dalam @value@ hari"
                badgeVariant={index % 2 === 0 ? "Terbaik" : "Promo"}
                originalPrice={
                  index === 1 || index === 2 ? Number(pkg.price) + 2000 : null
                }
              />
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Packages;
