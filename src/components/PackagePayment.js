import React from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Radio,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SimCardOutlinedIcon from "@mui/icons-material/SimCardOutlined";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const parseDataAmount = (value) => {
  const numericValue = Number.parseFloat(String(value).replace(/[^\d.]/g, ""));
  return Number.isNaN(numericValue) ? 0 : numericValue;
};

function PackagePayment({ currentUser, setCurrentUser }) {
  const { packageId } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = React.useState(null);
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [openInsufficientModal, setOpenInsufficientModal] =
    React.useState(false);
  const [openConfirmModal, setOpenConfirmModal] = React.useState(false);

  React.useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/packages/${packageId}`,
        );
        setPkg(response.data);
      } catch (fetchError) {
        setError("Paket tidak ditemukan.");
      }
    };

    fetchPackage();
  }, [packageId]);

  const processPayment = async () => {
    if (!currentUser || !pkg) {
      return;
    }

    if ((Number(currentUser.balance) || 0) < Number(pkg.price)) {
      setOpenInsufficientModal(true);
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const updatedUser = {
        ...currentUser,
        balance: (Number(currentUser.balance) || 0) - Number(pkg.price),
        package_amount:
          (Number(currentUser.package_amount) || 0) +
          parseDataAmount(pkg.data_amount),
      };

      await axios.post("http://localhost:3000/transactions", {
        user_id: currentUser.id,
        package_id: pkg.id,
        price: pkg.price,
        data_amount: pkg.data_amount,
        status: "completed",
        date: new Date().toISOString().split("T")[0],
      });

      await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
        balance: updatedUser.balance,
        package_amount: updatedUser.package_amount,
      });

      setCurrentUser(updatedUser);
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
      setMessage(`Pembelian ${pkg.name} berhasil diproses.`);

      setTimeout(() => {
        navigate("/history");
      }, 1200);
    } catch (purchaseError) {
      setError("Pembayaran paket gagal diproses.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f8fafc",
        py: { xs: 3, md: 4 },
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: "#fff",
              px: { xs: 2, md: 3 },
              py: 2,
              borderRadius: "16px",
              border: "1px solid rgba(15, 23, 42, 0.1)",
            }}
          >
            <Button
              component={Link}
              to="/packages"
              startIcon={<ArrowBackRoundedIcon />}
              sx={{ color: "#0f172a", fontWeight: 700 }}
            >
              Kembali
            </Button>
            <Typography
              sx={{ fontSize: "1.8rem", fontWeight: 900, color: "#0f172a" }}
            >
              Metode Pembayaran
            </Typography>
            <Box sx={{ width: 120, display: { xs: "none", md: "block" } }} />
          </Box>

          {message && <Alert severity="success">{message}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}

          <Box
            sx={{
              display: "grid",
              gap: 4,
              gridTemplateColumns: { xs: "1fr", lg: "1.8fr 0.9fr" },
              alignItems: "start",
            }}
          >
            <Box
              sx={{
                bgcolor: "#fff",
                borderRadius: "24px",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  px: 3,
                  py: 2.5,
                  borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
                }}
              >
                <Typography sx={{ color: "#111827", fontWeight: 900 }}>
                  E-commerce Pulse
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 3,
                  py: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 3,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <SimCardOutlinedIcon sx={{ color: "#111827" }} />
                  <Typography sx={{ color: "#0f172a", fontSize: "1.15rem" }}>
                    <Box component="span" sx={{ fontWeight: 800 }}>
                      Pulsa dari
                    </Box>{" "}
                    | Saldo {formatRupiah(currentUser?.balance || 0)}
                  </Typography>
                </Box>
                <Radio
                  checked
                  sx={{
                    color: "#ff1f5a",
                    "&.Mui-checked": { color: "#ff1f5a" },
                  }}
                />
              </Box>
            </Box>

            <Card
              elevation={0}
              sx={{
                p: 3,
                borderRadius: "24px",
                border: "1px solid rgba(15, 23, 42, 0.08)",
              }}
            >
              <Stack spacing={2.5}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Typography sx={{ color: "#111827" }}>Nomor</Typography>
                  <Typography sx={{ color: "#111827", fontWeight: 900 }}>
                    081332667707
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Typography sx={{ color: "#111827" }}>Paket</Typography>
                  <Typography sx={{ color: "#111827", fontWeight: 900 }}>
                    {pkg?.name || "-"}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Typography sx={{ color: "#111827" }}>Harga Total</Typography>
                  <Typography sx={{ color: "#111827", fontWeight: 900 }}>
                    {formatRupiah(pkg?.price)}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  onClick={() => setOpenConfirmModal(true)}
                  disabled={isSubmitting || !pkg}
                  sx={{
                    mt: 1,
                    py: 1.5,
                    borderRadius: "999px",
                    bgcolor: "#e11923",
                    fontWeight: 800,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#c5161f",
                      boxShadow: "none",
                    },
                  }}
                >
                  {isSubmitting ? "Memproses..." : "Bayar"}
                </Button>
              </Stack>
            </Card>
          </Box>
        </Stack>
      </Container>

      <Dialog
        open={openInsufficientModal}
        onClose={() => setOpenInsufficientModal(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Saldo Tidak Mencukupi</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#475467" }}>
            Saldo kamu belum cukup untuk membeli paket ini. Isi saldo terlebih
            dahulu agar pembayaran bisa dilanjutkan.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setOpenInsufficientModal(false)}
            sx={{ color: "#475467" }}
          >
            Nanti
          </Button>
          <Button
            component={Link}
            to="/topup"
            variant="contained"
            onClick={() => setOpenInsufficientModal(false)}
            sx={{
              borderRadius: "999px",
              bgcolor: "#e11923",
              fontWeight: 800,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#c5161f",
                boxShadow: "none",
              },
            }}
          >
            Top Up Saldo
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openConfirmModal}
        onClose={() => setOpenConfirmModal(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Konfirmasi Pembelian</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#475467" }}>
            Kamu akan membeli {pkg?.name || "paket ini"} seharga {formatRupiah(pkg?.price)}.
            Lanjutkan pembayaran menggunakan saldo?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpenConfirmModal(false)} sx={{ color: "#475467" }}>
            Batal
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setOpenConfirmModal(false);
              processPayment();
            }}
            sx={{
              borderRadius: "999px",
              bgcolor: "#e11923",
              fontWeight: 800,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#c5161f",
                boxShadow: "none",
              },
            }}
          >
            Ya, Bayar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default PackagePayment;
