import React from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import axios from "axios";
import { Link } from "react-router-dom";
import PackageListItem from "./PackageListItem";

const formatRupiah = (value) => {
  const amount = Number(value) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const Dashboard = ({ currentUser }) => {
  const [recommendedPackages, setRecommendedPackages] = React.useState([]);
  const [comboPackage, setComboPackage] = React.useState(null);

  React.useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await axios.get("http://localhost:3000/packages");
        const latestPackages = [...response.data].reverse();
        setRecommendedPackages(latestPackages.slice(0, 5));
        setComboPackage(
          latestPackages.find((item) => item.is_combo === true) || null,
        );
      } catch (error) {
        setRecommendedPackages([]);
        setComboPackage(null);
      }
    };

    fetchPackages();
  }, []);

  const balance = currentUser?.balance ?? 0;
  const mainQuota = currentUser?.package_amount || 0;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f4f7fb",
        background:
          "radial-gradient(circle at top left, rgba(255,255,255,0.95), rgba(244,247,251,0.92) 45%, rgba(239,244,255,0.9) 100%)",
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={4}>
          <Box
            sx={{
              p: { xs: 3, md: 4.5 },
              borderRadius: "36px",
              color: "#fff",
              background:
                "linear-gradient(135deg, #09275a 0%, #0b2f68 38%, #241d56 100%)",
              boxShadow: "0 30px 70px rgba(13, 35, 82, 0.24)",
            }}
          >
            <Box
              sx={{
                display: "grid",
                gap: 2.5,
                alignItems: "stretch",
                gridTemplateColumns: {
                  xs: "1fr",
                  lg: "minmax(320px, 1.25fr) minmax(220px, 0.75fr) minmax(220px, 0.75fr)",
                },
              }}
            >
              <Box
                sx={{
                  minHeight: { xs: 180, lg: 232 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  pr: { lg: 2 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "1rem",
                    color: "#ff4b4f",
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  Total saldo kamu
                </Typography>
                <Typography
                  sx={{
                    mt: 1.5,
                    fontSize: { xs: "3.2rem", md: "5.5rem" },
                    lineHeight: 1,
                    fontWeight: 900,
                    letterSpacing: "-0.05em",
                  }}
                >
                  {formatRupiah(balance)}
                </Typography>
                <Typography
                  sx={{
                    mt: 1.5,
                    fontSize: "1.05rem",
                    opacity: 0.9,
                  }}
                >
                  Aktif sampai 24 Des 2026
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 2.75,
                  borderRadius: "24px",
                  bgcolor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  minHeight: { xs: 160, lg: 232 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Typography sx={{ color: "rgba(255,255,255,0.72)", mb: 1 }}>
                  Kuota Utama
                </Typography>
                <Typography sx={{ fontSize: "2.2rem", fontWeight: 800 }}>
                  {mainQuota} GB
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={72}
                  sx={{
                    mt: 2,
                    height: 10,
                    borderRadius: 999,
                    bgcolor: "rgba(255,255,255,0.12)",
                    "& .MuiLinearProgress-bar": {
                      borderRadius: 999,
                      bgcolor: "#e12226",
                    },
                  }}
                />
              </Box>

              <Box
                sx={{
                  p: 2.75,
                  borderRadius: "24px",
                  bgcolor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  minHeight: { xs: 160, lg: 232 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Typography sx={{ color: "rgba(255,255,255,0.72)", mb: 1 }}>
                  Isi Saldo
                </Typography>
                <Typography sx={{ mt: 1.5, color: "rgba(255,255,255,0.55)" }}>
                  Tambah saldo untuk beli paket favoritmu
                </Typography>
                <Button
                  component={Link}
                  to="/topup"
                  variant="contained"
                  sx={{
                    mt: 2.5,
                    alignSelf: "flex-start",
                    px: 3,
                    py: 1.2,
                    borderRadius: "999px",
                    bgcolor: "#ffffff",
                    color: "#0f2154",
                    fontWeight: 800,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#eef2ff",
                      boxShadow: "none",
                    },
                  }}
                >
                  Isi Saldo
                </Button>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "32px",
              px: { xs: 3, md: 5 },
              py: { xs: 4, md: 5 },
              color: "#fff",
              background:
                "linear-gradient(120deg, #db1d21 0%, #f23b1a 45%, #ff6670 100%)",
              boxShadow: "0 22px 60px rgba(225, 34, 38, 0.22)",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: "auto -10% -35% auto",
                width: 360,
                height: 360,
                borderRadius: "36px",
                bgcolor: "rgba(255,255,255,0.08)",
                transform: "rotate(-12deg)",
              }}
            />
            <Chip
              label="Limited Offer"
              sx={{
                bgcolor: "rgba(255,255,255,0.16)",
                color: "#fff",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            />
            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: "2.2rem", md: "3rem" },
                fontWeight: 900,
              }}
            >
              {comboPackage?.name || "Combo Paket Pilihan"}
            </Typography>
            <Typography sx={{ mt: 1, fontSize: "1.15rem", maxWidth: 700 }}>
              {comboPackage
                ? `Combo terbaru ${Number(comboPackage.data_amount) || 0} GB untuk kebutuhan internet harianmu.`
                : "Paket combo terbaru akan tampil di sini saat data tersedia."}
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mt: 4, alignItems: { sm: "center" } }}
            >
              <Typography
                sx={{ fontSize: { xs: "2rem", md: "3rem" }, fontWeight: 900 }}
              >
                {formatRupiah(comboPackage?.price)}
              </Typography>
              <Button
                component={Link}
                to={comboPackage ? `/packages/${comboPackage.id}/payment` : "/packages"}
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                disabled={!comboPackage}
                sx={{
                  bgcolor: "#fff",
                  color: "#d7161f",
                  px: 4,
                  py: 1.6,
                  borderRadius: "999px",
                  boxShadow: "none",
                  fontWeight: 800,
                  "&:hover": {
                    bgcolor: "#fff4f4",
                    boxShadow: "none",
                  },
                }}
              >
                Beli Sekarang
              </Button>
            </Stack>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: { xs: "flex-start", md: "center" },
              justifyContent: "space-between",
              gap: 2,
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: { xs: "2rem", md: "2.3rem" },
                  fontWeight: 900,
                  color: "#0f2154",
                }}
              >
                Rekomendasi Paket
              </Typography>
              <Typography
                sx={{ mt: 0.5, color: "#49556f", fontSize: "1.05rem" }}
              >
                Pilihan terbaik khusus untuk aktivitas digitalmu
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/packages"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{ color: "#d7171f", fontWeight: 800 }}
            >
              Lihat Semua
            </Button>
          </Box>

          {recommendedPackages.length === 0 ? (
            <Alert severity="info">
              Data paket belum tersedia. Pastikan `json-server` sedang berjalan.
            </Alert>
          ) : (
            <Stack spacing={2.25}>
              {recommendedPackages.map((pkg, index) => (
                <PackageListItem
                  key={`${pkg.id}-${index}`}
                  pkg={pkg}
                  badgeLabel="Promo berakhir dalam 3 hari"
                  badgeVariant={pkg.is_combo ? "Combo" : index % 2 === 0 ? "Terbaik" : "Promo"}
                  originalPrice={index < 2 ? Number(pkg.price) + 2000 : null}
                  actionLabel="Checkout"
                  actionTo={`/packages/${pkg.id}/payment`}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  );
};

export default Dashboard;
