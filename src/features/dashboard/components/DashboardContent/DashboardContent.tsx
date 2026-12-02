import { Box, Paper, Stack, Typography } from "@mui/material";
import WeekSlider from "../WeekSlider/WeekSlider";
import TemperatureChart from "../TemperatureChart/TemperatureChart";
import CurrentWeatherSummary from "../CurrentWeatherSummary/CurrentWeatherSummary";
import { useTranslation } from "react-i18next";

function DashboardContent() {
  const { t } = useTranslation();

  return (
    <Stack spacing={{ xs: 2, lg: 3.5 }}>
      <title>{t("dashboard.title")}</title>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xxl: "607fr 744fr" },
          gap: { xs: 2, lg: "41px" },
        }}
      >
        <CurrentWeatherSummary />
        <Paper
          elevation={0}
          sx={{
            height: 274,
            backgroundColor: (theme) => theme.vars.palette.app.gray[200],
            borderRadius: 6,
            padding: 2,
          }}
        >
          <TemperatureChart />
        </Paper>
      </Box>
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          height: 381,
          backgroundColor: (theme) => theme.vars.palette.app.gray[200],
          borderRadius: 6,
          padding: "24px 28px",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
        }}
      >
        <Typography
          component="h5"
          variant="h5"
          sx={{
            fontSize: 24,
            fontWeight: 600,
            flexShrink: 0,
            lineHeight: "normal",
            letterSpacing: "normal",
          }}
        >
          {t("dashboard.slider.title")}
        </Typography>
        <WeekSlider />
      </Paper>
    </Stack>
  );
}

export default DashboardContent;
