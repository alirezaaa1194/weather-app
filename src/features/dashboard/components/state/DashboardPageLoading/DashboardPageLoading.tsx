import { Box, Stack, Typography } from "@mui/material";
import { keyframes } from "@emotion/react";
import { useTranslation } from "react-i18next";

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
`;

export default function DashboardPageLoading() {
  const { t } = useTranslation();

  return (
    <Stack
      spacing={2.5}
      aria-busy="true"
      aria-live="polite"
      role="status"
      sx={{
        width: "100%",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: (theme) => theme.vars.palette.app.gray[100],
      }}
    >
      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
        {["-0.24s", "-0.12s", "0s"].map((delay) => (
          <Box
            key={delay}
            component="span"
            sx={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: "#5b8def",
              animation: `${bounce} 1.2s infinite ease-in-out both`,
              animationDelay: delay,
            }}
          />
        ))}
      </Stack>
      <Typography component="p" variant="body1" sx={{ fontSize: 14, fontWeight: 400, color: (theme) => theme.vars.palette.app.gray[400], letterSpacing: "0.5px" }}>
        {t("common.loading")}
      </Typography>
    </Stack>
  );
}
