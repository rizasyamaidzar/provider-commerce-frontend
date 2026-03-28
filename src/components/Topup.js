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
  Grid,
  Radio,
  Stack,
  Typography,
} from "@mui/material";
import axios from "axios";

const topupOptions = [
  { amount: 2000, payAmount: 3300, discount: 6 },
  { amount: 3000, payAmount: 4750, discount: 5 },
  { amount: 5000, payAmount: 7000, discount: 0 },
  { amount: 10000, payAmount: 12250, discount: 0 },
  { amount: 15000, payAmount: 16295, discount: 3 },
  { amount: 20000, payAmount: 20500, discount: 5 },
  { amount: 25000, payAmount: 26295, discount: 2 },
  { amount: 30000, payAmount: 30995, discount: 3 },
  { amount: 35000, payAmount: 36495, discount: 1 },
  { amount: 40000, payAmount: 41495, discount: 1 },
  { amount: 50000, payAmount: 51000, discount: 2 },
  { amount: 100000, payAmount: 99995, discount: 1 },
  { amount: 150000, payAmount: 149000, discount: 2 },
  { amount: 200000, payAmount: 199995, discount: 1 },
];

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const paymentMethods = [
  {
    id: "qris",
    label: "QRIS",
    description: "Bayar instan dengan scan QR dari e-wallet atau mobile banking.",
  },
  {
    id: "bank_transfer",
    label: "Transfer Bank",
    description: "Transfer manual ke virtual account sebelum saldo ditambahkan.",
  },
];

function Topup({ currentUser, setCurrentUser }) {
  const [selectedOption, setSelectedOption] = React.useState(topupOptions[2]);
  const [selectedMethod, setSelectedMethod] = React.useState(paymentMethods[0]);
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [openConfirmModal, setOpenConfirmModal] = React.useState(false);

  const processTopup = async () => {
    if (!currentUser || !selectedOption) {
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const newBalance = (Number(currentUser.balance) || 0) + selectedOption.amount;

      await axios.post("http://localhost:3000/topups", {
        user_id: currentUser.id,
        amount: selectedOption.amount,
        method: selectedMethod.id,
        status: "success",
        date: new Date().toISOString().split("T")[0],
      });

      await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
        balance: newBalance,
      });

      const updatedUser = {
        ...currentUser,
        balance: newBalance,
      };

      setCurrentUser(updatedUser);
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
      setMessage(
        `Top up berhasil via ${selectedMethod.label}. Saldo kamu bertambah ${formatRupiah(selectedOption.amount)}.`,
      );
    } catch (topupError) {
      setError("Top up gagal diproses. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
              Isi Saldo
            </Typography>
            <Typography
              sx={{
                mt: 1,
                color: "#0f2154",
                fontSize: { xs: "2rem", md: "2.7rem" },
                fontWeight: 900,
              }}
            >
              Pilih nominal top up
            </Typography>
            <Typography sx={{ mt: 1, color: "#5c6780" }}>
              Pilih nominal seperti referensi desain, lalu lanjutkan pembayaran
              untuk menambah saldo customer.
            </Typography>
          </Box>

          {message && <Alert severity="success">{message}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}

          <Grid container spacing={2.5}>
            {topupOptions.map((option) => {
              const isSelected = selectedOption?.amount === option.amount;

              return (
                <Grid item xs={12} sm={6} md={4} lg={2.4} key={option.amount}>
                  <Card
                    elevation={0}
                    onClick={() => setSelectedOption(option)}
                    sx={{
                      position: "relative",
                      cursor: "pointer",
                      minHeight: 124,
                      p: 2.5,
                      borderRadius: "0px",
                      border: isSelected
                        ? "2px solid #ff5a36"
                        : "1px solid rgba(16, 24, 40, 0.12)",
                      boxShadow: "none",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      "&::after": isSelected
                        ? {
                            content: '""',
                            position: "absolute",
                            right: 0,
                            bottom: 0,
                            width: 0,
                            height: 0,
                            borderStyle: "solid",
                            borderWidth: "0 0 18px 18px",
                            borderColor: "transparent transparent #ff5a36 transparent",
                          }
                        : {},
                    }}
                  >
                    {option.discount > 0 && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          right: 12,
                          px: 1,
                          py: 0.5,
                          bgcolor: "#ffd400",
                          color: "#fff",
                          fontWeight: 800,
                          fontSize: "0.85rem",
                          lineHeight: 1.1,
                          textAlign: "center",
                          clipPath:
                            "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)",
                        }}
                      >
                        {option.discount}% OFF
                      </Box>
                    )}

                    <Typography
                      sx={{
                        color: isSelected ? "#ff5a36" : "#111827",
                        fontSize: "2rem",
                        fontWeight: 800,
                        textAlign: "center",
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {new Intl.NumberFormat("id-ID").format(option.amount)}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.5,
                        color: "#697388",
                        textAlign: "center",
                        fontSize: "1rem",
                      }}
                    >
                      Bayar: {formatRupiah(option.payAmount)}
                    </Typography>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Box
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: "28px",
              bgcolor: "#ffffff",
              boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
            }}
          >
            <Typography
              sx={{
                color: "#0f2154",
                fontSize: { xs: "1.5rem", md: "1.8rem" },
                fontWeight: 900,
              }}
            >
              Metode Pembayaran
            </Typography>
            <Typography sx={{ mt: 0.8, color: "#6b7280" }}>
              Pilih metode pembayaran yang ingin kamu gunakan.
            </Typography>

            <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
              {paymentMethods.map((method) => {
                const isActive = selectedMethod.id === method.id;

                return (
                  <Grid item xs={12} md={6} key={method.id}>
                    <Card
                      elevation={0}
                      onClick={() => setSelectedMethod(method)}
                      sx={{
                        cursor: "pointer",
                        p: 2.5,
                        borderRadius: "24px",
                        border: isActive
                          ? "2px solid #e12226"
                          : "1px solid rgba(16, 24, 40, 0.12)",
                        bgcolor: isActive ? "#fff7f7" : "#ffffff",
                        boxShadow: "none",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          gap: 2,
                        }}
                      >
                        <Box>
                          <Typography
                            sx={{
                              color: "#0f2154",
                              fontSize: "1.2rem",
                              fontWeight: 800,
                            }}
                          >
                            {method.label}
                          </Typography>
                          <Typography sx={{ mt: 0.7, color: "#6b7280" }}>
                            {method.description}
                          </Typography>
                        </Box>
                        <Radio
                          checked={isActive}
                          value={method.id}
                          sx={{
                            color: "#d0d5dd",
                            "&.Mui-checked": {
                              color: "#e12226",
                            },
                          }}
                        />
                      </Box>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Box>

          <Box
            sx={{
              mt: 1,
              p: { xs: 3, md: 4 },
              borderRadius: "28px",
              bgcolor: "#ffffff",
              boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
              display: "flex",
              alignItems: { xs: "flex-start", md: "center" },
              justifyContent: "space-between",
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
            }}
          >
            <Box>
              <Typography sx={{ color: "#6b7280" }}>Nominal terpilih</Typography>
              <Typography
                sx={{
                  mt: 0.5,
                  color: "#0f2154",
                  fontSize: "2rem",
                  fontWeight: 900,
                }}
              >
                {new Intl.NumberFormat("id-ID").format(selectedOption.amount)}
              </Typography>
              <Typography sx={{ mt: 0.5, color: "#6b7280" }}>
                Total bayar {formatRupiah(selectedOption.payAmount)}
              </Typography>
              <Typography sx={{ mt: 0.5, color: "#6b7280" }}>
                Metode pembayaran {selectedMethod.label}
              </Typography>
            </Box>

            <Button
              variant="contained"
              onClick={() => setOpenConfirmModal(true)}
              disabled={isSubmitting}
              sx={{
                px: 4,
                py: 1.6,
                borderRadius: "999px",
                bgcolor: "#e12226",
                fontWeight: 800,
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#c4191d",
                  boxShadow: "none",
                },
              }}
            >
              {isSubmitting ? "Memproses..." : "Bayar Sekarang"}
            </Button>
          </Box>
        </Stack>
      </Container>

      <Dialog
        open={openConfirmModal}
        onClose={() => setOpenConfirmModal(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Konfirmasi Top Up</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#475467" }}>
            Kamu akan melakukan top up sebesar {formatRupiah(selectedOption.amount)}
            {" "}dengan metode {selectedMethod.label}. Lanjutkan pembayaran?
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
              processTopup();
            }}
            sx={{
              borderRadius: "999px",
              bgcolor: "#e12226",
              fontWeight: 800,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#c4191d",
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

export default Topup;
