import React from "react";
import { Box, Typography } from "@mui/material";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import SimCardOutlinedIcon from "@mui/icons-material/SimCardOutlined";

const iconMap = {
  package: LayersOutlinedIcon,
  topup: SimCardOutlinedIcon,
};

function HistoryInboxItem({ item }) {
  const Icon = iconMap[item.kind] || LayersOutlinedIcon;

  return (
    <Box
      sx={{
        px: { xs: 2, md: 3 },
        py: 2.5,
        display: "flex",
        alignItems: "flex-start",
        gap: 2,
        borderTop: "1px solid rgba(15, 23, 42, 0.08)",
      }}
    >
      <Icon sx={{ color: "#22324a", mt: 0.3 }} />
      <Box>
        <Typography
          sx={{
            color: "#0f2154",
            fontSize: "1.5rem",
            fontWeight: 900,
            lineHeight: 1.2,
          }}
        >
          {item.title}
        </Typography>
        <Typography
          sx={{
            mt: 0.4,
            color: "#56657e",
            fontSize: "1.02rem",
            lineHeight: 1.55,
          }}
        >
          {item.description}
        </Typography>
        <Typography
          sx={{
            mt: 0.8,
            color: "#7b879b",
            fontSize: "0.96rem",
          }}
        >
          {item.displayDate}
        </Typography>
      </Box>
    </Box>
  );
}

export default HistoryInboxItem;
