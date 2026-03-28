import React from "react";
import { Box, Button, Card, Chip, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const formatDataAmount = (value) => {
  const numeric = Number(value);
  if (Number.isNaN(numeric)) {
    return value;
  }

  return `${numeric} GB`;
};

function PackageListItem({
  pkg,
  badgeLabel,
  badgeVariant = "Promo",
  originalPrice,
  actionLabel = "Beli",
  actionTo,
}) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: "24px",
        px: { xs: 2.5, md: 3 },
        py: 2.5,
        border: "1px solid rgba(15, 23, 42, 0.06)",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.04)",
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" spacing={0}>
          <Chip
            label={badgeLabel}
            sx={{
              borderRadius: "10px 0 0 10px",
              bgcolor: "#f20f2b",
              color: "#fff",
              fontWeight: 800,
              height: 30,
              "& .MuiChip-label": {
                px: 1.5,
              },
            }}
          />
          <Chip
            label={badgeVariant}
            sx={{
              borderRadius: "0 10px 10px 0",
              bgcolor: "#102f63",
              color: "#fff",
              fontWeight: 700,
              height: 30,
              "& .MuiChip-label": {
                px: 1.4,
              },
            }}
          />
        </Stack>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ color: "#3f4857", fontSize: "1.05rem" }}>
              {pkg.name}
            </Typography>
            <Typography
              sx={{
                mt: 0.7,
                color: "#242a35",
                fontSize: "1.7rem",
                fontWeight: 900,
                letterSpacing: "-0.03em",
              }}
            >
              {formatDataAmount(pkg.data_amount)}
            </Typography>
          </Box>

          <Box sx={{ textAlign: "right" }}>
            {originalPrice ? (
              <Typography
                sx={{
                  color: "#9aa4b2",
                  textDecoration: "line-through",
                  fontSize: "1rem",
                }}
              >
                {formatRupiah(originalPrice)}
              </Typography>
            ) : null}
            <Typography
              sx={{
                color: "#1f2937",
                fontSize: "1.9rem",
                fontWeight: 900,
                letterSpacing: "-0.03em",
              }}
            >
              {formatRupiah(pkg.price)}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            component={Link}
            to={actionTo || `/packages/${pkg.id}/payment`}
            variant="contained"
            sx={{
              borderRadius: "999px",
              px: 3,
              py: 1,
              bgcolor: "#e11923",
              fontWeight: 800,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#c5161f",
                boxShadow: "none",
              },
            }}
          >
            {actionLabel}
          </Button>
        </Box>
      </Stack>
    </Card>
  );
}

export default PackageListItem;
