import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { getWeatherIcon } from "../../../services/week-slider.services";
import WeekItemCard from "./WeekItemCard";
import type { WeekTempItemProps } from "../../../types/week-temp-item.types";

function WeekTempItem({ date, weatherCode, maxTemp, isToday }: WeekTempItemProps) {
  const { t, i18n } = useTranslation();
  const WeatherIcon = getWeatherIcon(weatherCode);
  const locale = i18n.resolvedLanguage === "fa" ? "fa-IR-u-ca-persian" : "en-US";
  const dayName = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));

  return (
    <WeekItemCard>
      <Typography
        component="h6"
        variant="body2"
        sx={{
          color: (theme) => theme.vars.palette.app.gray[400],
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "normal",
          letterSpacing: "normal",
          position: "relative",
          "&::after": {
            content: '""',
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "-14px",
            margin: "auto",
            width: "100%",
            height: 2,
            background: "linear-gradient(to right, #36363600, #7e7e7e, #36363600)",
          },
        }}
      >
        {isToday ? t("common.today") : dayName}
      </Typography>
      <Box component="img" src={WeatherIcon} alt="sun cloud" sx={{ width: 70, height: 70, objectFit: "cover" }} />
      <Typography component="h6" variant="subtitle1" sx={{ fontSize: 18, fontWeight: 500, lineHeight: "normal", letterSpacing: "normal", color: (theme) => theme.vars.palette.app.gray[400] }}>
        {maxTemp}°C
      </Typography>
    </WeekItemCard>
  );
}

export default WeekTempItem;
