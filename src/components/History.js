import React, { useEffect, useState } from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import axios from "axios";
import { Link } from "react-router-dom";
import HistoryInboxItem from "./HistoryInboxItem";

const monthFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  year: "numeric",
});

const displayDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const mapMethodLabel = (method) => {
  if (method === "qris") {
    return "QRIS";
  }

  if (method === "bank_transfer") {
    return "Transfer Bank";
  }

  return method;
};

const buildDate = (dateString) => {
  const safeDate = dateString || new Date().toISOString().split("T")[0];
  return new Date(`${safeDate}T12:00:00`);
};

const buildPackageHistoryItem = (transaction, pkg) => {
  const txDate = buildDate(transaction.date);
  const dataAmount = transaction.data_amount || pkg?.data_amount || "0GB";

  return {
    id: `transaction-${transaction.id}`,
    kind: "package",
    monthLabel: monthFormatter.format(txDate),
    sortValue: txDate.getTime(),
    displayDate: displayDateFormatter.format(txDate),
    title: `${pkg?.name || "Paket Internet"} telah diaktifkan`,
    description: `Paket ${pkg?.name || "internet"} ${dataAmount} berhasil dibeli dan aktif untuk nomor kamu. Harga paket ${formatRupiah(transaction.price)} dengan status ${transaction.status}.`,
  };
};

const buildTopupHistoryItem = (topup) => {
  const topupDate = buildDate(topup.date);

  return {
    id: `topup-${topup.id}`,
    kind: "topup",
    monthLabel: monthFormatter.format(topupDate),
    sortValue: topupDate.getTime(),
    displayDate: displayDateFormatter.format(topupDate),
    title: "Topup Berhasil",
    description: `Topup ${formatRupiah(topup.amount)} menggunakan ${mapMethodLabel(topup.method)} berhasil diproses dengan status ${topup.status}.`,
  };
};

function History({ currentUser }) {
  const [historyGroups, setHistoryGroups] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [packagesRes, transactionsRes, topupsRes] = await Promise.all([
        axios.get("http://localhost:3000/packages"),
        axios.get("http://localhost:3000/transactions"),
        axios.get("http://localhost:3000/topups"),
      ]);

      const packages = packagesRes.data;

      const transactionItems = transactionsRes.data
        .filter((item) => item.user_id === currentUser?.id)
        .map((transaction) => {
          const pkg = packages.find(
            (item) => item.id === transaction.package_id,
          );
          return buildPackageHistoryItem(transaction, pkg);
        });

      const topupItems = topupsRes.data
        .filter((item) => item.user_id === currentUser?.id)
        .map(buildTopupHistoryItem);

      const mergedItems = [...transactionItems, ...topupItems].sort(
        (a, b) => b.sortValue - a.sortValue,
      );

      const grouped = mergedItems.reduce((acc, item) => {
        const existingGroup = acc.find(
          (group) => group.monthLabel === item.monthLabel,
        );

        if (existingGroup) {
          existingGroup.items.push(item);
        } else {
          acc.push({
            monthLabel: item.monthLabel,
            items: [item],
          });
        }

        return acc;
      }, []);

      setHistoryGroups(grouped);
    };

    fetchData();
  }, [currentUser]);

  const totalItems = historyGroups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#ffffff",
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={0}>
          <Box
            sx={{
              px: { xs: 2, md: 3 },
              py: 2,
              borderBottom: "1px solid rgba(15, 23, 42, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Button
              component={Link}
              to="/beranda"
              startIcon={<ArrowBackRoundedIcon />}
              sx={{ color: "#0f2154", fontWeight: 700 }}
            >
              Kembali
            </Button>
            <Typography
              sx={{
                color: "#0f2154",
                fontSize: { xs: "1.8rem", md: "2.1rem" },
                fontWeight: 900,
              }}
            >
              Kotak Masuk
            </Typography>
          </Box>

          <Box sx={{ px: { xs: 2, md: 3 }, py: 2 }}>
            <Typography
              sx={{
                color: "#0f2154",
                fontSize: "1.7rem",
                fontWeight: 900,
              }}
            >
              Histori Transaksi ({totalItems})
            </Typography>
          </Box>

          <Stack spacing={0}>
            {historyGroups.map((group) => (
              <Box key={group.monthLabel}>
                <Box sx={{ px: { xs: 2, md: 3 }, py: 1.4 }}>
                  <Typography
                    sx={{
                      color: "#0f2154",
                      fontSize: "1.6rem",
                      fontWeight: 900,
                      textTransform: "capitalize",
                    }}
                  >
                    {group.monthLabel}
                  </Typography>
                </Box>

                <Box>
                  {group.items.map((item) => (
                    <HistoryInboxItem key={item.id} item={item} />
                  ))}
                </Box>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default History;
