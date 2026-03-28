import React from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  Checkbox,
  Container,
  FormControlLabel,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useNavigate } from "react-router-dom";

const initialForm = {
  name: "",
  price: "",
  data_amount: "",
  type: "internet",
  is_combo: false,
};

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

function AdminDashboard({ currentUser, onLogout }) {
  const [packages, setPackages] = React.useState([]);
  const [form, setForm] = React.useState(initialForm);
  const [editingId, setEditingId] = React.useState(null);
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();

  const fetchPackages = React.useCallback(async () => {
    setLoading(true);

    try {
      const response = await axios.get("http://localhost:3000/packages");
      const sortedPackages = [...response.data].sort(
        (a, b) => Number(b.id) - Number(a.id),
      );
      setPackages(sortedPackages);
    } catch (fetchError) {
      setError("Data paket gagal dimuat.");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const handleLogout = () => {
    onLogout?.();
    navigate("/");
  };

  const handleChange = (field) => (event) => {
    const nextValue =
      field === "is_combo" ? event.target.checked : event.target.value;

    setForm((prev) => ({
      ...prev,
      [field]: nextValue,
    }));

    setMessage("");
    setError("");
  };

  const handleEdit = (pkg) => {
    setEditingId(pkg.id);
    setForm({
      name: pkg.name || "",
      price: pkg.price ?? "",
      data_amount: pkg.data_amount ?? "",
      type: pkg.type || "internet",
      is_combo: Boolean(pkg.is_combo),
    });
    setMessage("");
    setError("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!form.name || !form.price || !form.data_amount || !form.type) {
      setError("Semua field paket wajib diisi.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      data_amount: Number(form.data_amount),
      type: form.type.trim(),
      is_combo: Boolean(form.is_combo),
    };

    try {
      if (editingId) {
        await axios.patch(
          `http://localhost:3000/packages/${editingId}`,
          payload,
        );
        setMessage("Paket berhasil diperbarui.");
      } else {
        await axios.post("http://localhost:3000/packages", payload);
        setMessage("Paket baru berhasil ditambahkan.");
      }

      handleCancelEdit();
      await fetchPackages();
    } catch (submitError) {
      setError("Perubahan paket gagal disimpan.");
    }
  };

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm(
      "Yakin ingin menghapus paket ini dari daftar?",
    );

    if (!isConfirmed) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await axios.delete(`http://localhost:3000/packages/${id}`);
      setMessage("Paket berhasil dihapus.");

      if (editingId === id) {
        handleCancelEdit();
      }

      await fetchPackages();
    } catch (deleteError) {
      setError("Paket gagal dihapus.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={4}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "center" },
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
            }}
          >
            <Box>
              <Typography sx={{ color: "#e12226", fontWeight: 800 }}>
                Admin Panel
              </Typography>
              <Typography
                sx={{
                  mt: 1,
                  color: "#0f2154",
                  fontSize: { xs: "2rem", md: "2.7rem" },
                  fontWeight: 900,
                }}
              >
                Paket Data
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<LogoutRoundedIcon />}
              onClick={handleLogout}
              sx={{
                borderRadius: "999px",
                bgcolor: "#e12226",
                px: 3,
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#c4191d",
                  boxShadow: "none",
                },
              }}
            >
              Logout
            </Button>
          </Box>

          {message && <Alert severity="success">{message}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}

          <Grid container spacing={3}>
            <Grid item xs={12} lg={4}>
              <Card
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: "28px",
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
                  position: { lg: "sticky" },
                  top: 24,
                }}
              >
                <Stack component="form" spacing={2.2} onSubmit={handleSubmit}>
                  <Box>
                    <Typography
                      sx={{
                        color: "#0f2154",
                        fontSize: "1.5rem",
                        fontWeight: 900,
                      }}
                    >
                      {editingId ? "Edit Paket" : "Tambah Paket"}
                    </Typography>
                    <Typography sx={{ mt: 0.8, color: "#667085" }}>
                      Isi data paket sesuai schema terbaru di server.
                    </Typography>
                  </Box>

                  <TextField
                    label="Nama Paket"
                    value={form.name}
                    onChange={handleChange("name")}
                    fullWidth
                  />
                  <TextField
                    label="Harga"
                    type="number"
                    value={form.price}
                    onChange={handleChange("price")}
                    fullWidth
                  />
                  <TextField
                    label="Data Amount (GB)"
                    type="number"
                    value={form.data_amount}
                    onChange={handleChange("data_amount")}
                    fullWidth
                  />
                  <TextField
                    select
                    label="Type"
                    value={form.type}
                    onChange={handleChange("type")}
                    fullWidth
                  >
                    <MenuItem value="internet">internet</MenuItem>
                    <MenuItem value="combo">combo</MenuItem>
                  </TextField>

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={form.is_combo}
                        onChange={handleChange("is_combo")}
                      />
                    }
                    label="Tampilkan sebagai paket combo"
                  />

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<AddRoundedIcon />}
                      sx={{
                        flex: 1,
                        borderRadius: "999px",
                        bgcolor: "#e12226",
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "#c4191d",
                          boxShadow: "none",
                        },
                      }}
                    >
                      {editingId ? "Simpan Perubahan" : "Tambah Paket"}
                    </Button>

                    {editingId && (
                      <Button
                        variant="outlined"
                        onClick={handleCancelEdit}
                        sx={{ flex: 1, borderRadius: "999px" }}
                      >
                        Batal
                      </Button>
                    )}
                  </Stack>
                </Stack>
              </Card>
            </Grid>

            <Grid item xs={12} lg={8}>
              <Stack spacing={2}>
                <Typography
                  sx={{ color: "#0f2154", fontSize: "1.4rem", fontWeight: 900 }}
                >
                  Daftar Paket ({packages.length})
                </Typography>

                {loading ? (
                  <Alert severity="info">Memuat data paket...</Alert>
                ) : (
                  <Stack spacing={2}>
                    {packages.map((pkg) => (
                      <Card
                        key={pkg.id}
                        elevation={0}
                        sx={{
                          p: 3,
                          borderRadius: "26px",
                          boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
                        }}
                      >
                        <Stack
                          direction={{ xs: "column", md: "row" }}
                          spacing={2}
                          justifyContent="space-between"
                          alignItems={{ xs: "flex-start", md: "center" }}
                        >
                          <Box>
                            <Typography
                              sx={{
                                color: "#0f2154",
                                fontSize: "1.25rem",
                                fontWeight: 900,
                              }}
                            >
                              {pkg.name}
                            </Typography>
                            <Typography sx={{ mt: 0.8, color: "#667085" }}>
                              {pkg.data_amount} GB · {pkg.type} ·{" "}
                              {pkg.is_combo ? "Combo" : "Regular"}
                            </Typography>
                            <Typography
                              sx={{
                                mt: 1.2,
                                color: "#e12226",
                                fontSize: "1.2rem",
                                fontWeight: 800,
                              }}
                            >
                              {formatRupiah(pkg.price)}
                            </Typography>
                          </Box>

                          <Stack direction="row" spacing={1.2}>
                            <Button
                              variant="outlined"
                              startIcon={<EditRoundedIcon />}
                              onClick={() => handleEdit(pkg)}
                              sx={{ borderRadius: "999px" }}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="contained"
                              color="error"
                              startIcon={<DeleteOutlineRoundedIcon />}
                              onClick={() => handleDelete(pkg.id)}
                              sx={{
                                borderRadius: "999px",
                                boxShadow: "none",
                              }}
                            >
                              Hapus
                            </Button>
                          </Stack>
                        </Stack>
                      </Card>
                    ))}
                  </Stack>
                )}
              </Stack>
            </Grid>
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}

export default AdminDashboard;
