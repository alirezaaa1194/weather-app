import { Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import CurrentWeatherSummaryCard from "../CurrentWeatherSummaryCard";

function CurrentWeatherSummaryEmpty() {
  const { t } = useTranslation();

  return (
    <CurrentWeatherSummaryCard>
      <Stack spacing={2} sx={{ width: "100%", alignItems: "center", justifyContent: "center", padding: "16px 0" }}>
        <Typography>{t("dashboard.weather.noData")}</Typography>
      </Stack>
    </CurrentWeatherSummaryCard>
  );
}

export default CurrentWeatherSummaryEmpty;
