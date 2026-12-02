import { LocationOn } from "@mui/icons-material";
import { Box, Stack, Typography } from "@mui/material";
import { use } from "react";
import { CityContext } from "@/contexts/cityContext/cityContext";
import { useTranslation } from "react-i18next";
import type { AppLanguageType } from "@/types";
import CurrentWeatherSummaryCard from "./CurrentWeatherSummaryCard";
import CurrentWeatherSummaryLoading from "./state/CurrentWeatherSummaryLoading";
import CurrentWeatherSummaryError from "./state/CurrentWeatherSummaryError";
import CurrentWeatherSummaryEmpty from "./state/CurrentWeatherSummaryEmpty";
import { useCurrentWeather } from "../../hooks/useCurrentWeather";

const metaTextSx = {
  fontSize: { xs: 12, md: 14 },
  fontWeight: 400,
  lineHeight: "normal",
  letterSpacing: "normal",
};

function CurrentWeatherSummary() {
  const { selectedCity } = use(CityContext);
  const { t, i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || "en") as AppLanguageType;
  const { data, isLoading, isError, refetch } = useCurrentWeather(selectedCity, language);
  const weather = data?.weather[0];

  if (isLoading) {
    return <CurrentWeatherSummaryLoading />;
  }

  if (isError) {
    return <CurrentWeatherSummaryError refetch={refetch} />;
  }

  if (!data) {
    return <CurrentWeatherSummaryEmpty />;
  }

  return (
    <CurrentWeatherSummaryCard>
      <Stack
        direction={{ xs: "column-reverse", md: "column" }}
        spacing={{ xs: 1.5, md: 2 }}
        sx={{
          minWidth: 0,
          width: { xs: "100%", md: "auto" },
        }}
      >
        <Stack
          component="span"
          direction="row"
          spacing={{ xs: 0.75, sm: 1 }}
          sx={{
            width: "fit-content",
            maxWidth: "100%",
            alignItems: "center",
            padding: {
              xs: "6px 12px 6px 10px",
              sm: "8px 16px 8px 12px",
              md: "10px 20px 10px 13px",
            },
            borderRadius: "50px",
            backgroundColor: "#cdd9e0",
            color: "#3d4852",
            fontSize: { xs: 12, sm: 14, md: 16 },
            fontWeight: 400,
            lineHeight: "100%",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            alignSelf: { xs: "flex-start", md: "auto" },
            "& svg": {
              flexShrink: 0,
            },
          }}
        >
          <LocationOn />
          {selectedCity?.local_names?.[language] || selectedCity?.name}
        </Stack>

        <Stack
          spacing={0.5}
          sx={{
            color: (theme) => theme.vars.palette.app.gray[400],
            minWidth: 0,
            order: { xs: 2, md: 0 },
            alignItems: { xs: "flex-start", md: "stretch" },
          }}
        >
          <Typography
            component="h4"
            variant="h4"
            sx={{
              fontSize: { xs: 18, sm: 22, md: 26, xl: 32 },
              fontWeight: 500,
              margin: 0,
              lineHeight: 1.15,
              letterSpacing: "normal",
            }}
          >
            {new Date((data.dt + data.timezone) * 1000).toLocaleDateString(language, {
              weekday: "long",
              timeZone: "UTC",
            })}
          </Typography>
          <Stack direction="row" spacing={{ xs: 1.5, md: 2.5 }} sx={{ alignItems: "center", flexWrap: "wrap" }}>
            <Typography component="span" variant="body2" sx={metaTextSx}>
              {new Date((data.dt + data.timezone) * 1000).toLocaleDateString(language, {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })}
            </Typography>
            <Typography component="span" variant="body2" sx={metaTextSx}>
              {new Date((data.dt + data.timezone) * 1000).toLocaleTimeString(language, {
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "UTC",
              })}
            </Typography>
          </Stack>
        </Stack>

        <Stack
          sx={{
            color: (theme) => theme.vars.palette.app.gray[400],
            order: { xs: 1, md: 0 },
            flexDirection: { xs: "row", md: "column" },
            alignItems: { xs: "baseline", md: "stretch" },
            justifyContent: { xs: "space-between", md: "flex-start" },
            flexWrap: { xs: "wrap", md: "nowrap" },
            gap: { xs: "6px 12px", md: 0 },
          }}
        >
          <Typography
            component="h4"
            variant="h3"
            sx={{
              fontSize: { xs: 26, sm: 32, md: 34, xl: 40 },
              fontWeight: 500,
              margin: 0,
              lineHeight: 1.1,
              letterSpacing: "normal",
            }}
          >
            {`${Math.round(data.main.temp)} °C`}
          </Typography>
          <Stack direction="row" spacing={{ xs: 1.5, md: 1.25 }} sx={{ alignItems: "center" }}>
            <Typography component="span" variant="body2" sx={{ ...metaTextSx, color: (theme) => theme.vars.palette.app.gray[400] }}>
              {t("dashboard.weather.high")}: {Math.round(data.main.temp_max)}°
            </Typography>
            <Typography component="span" variant="body2" sx={{ ...metaTextSx, color: (theme) => theme.vars.palette.app.gray[400] }}>
              {t("dashboard.weather.low")}: {Math.round(data.main.temp_min)}°
            </Typography>
          </Stack>
        </Stack>
      </Stack>
      <Stack
        sx={{
          alignItems: { xs: "center", md: "flex-start" },
          flexShrink: 0,
          width: { xs: "100%", md: "auto" },
          flexDirection: { xs: "row", md: "column" },
          justifyContent: { xs: "space-between", md: "flex-start" },
          gap: { xs: 1.5, md: 0 },
          paddingBottom: { xs: 1.5, md: 0 },
          borderBottom: { xs: "1px solid rgba(0, 0, 0, 0.06)", md: "none" },
        }}
      >
        {weather && (
          <Box
            component="img"
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
            sx={{
              width: { xs: 64, sm: 84, md: 150, xl: 200 },
              height: { xs: 64, sm: 84, md: 100, xl: 115 },
              flexShrink: { xs: 0, md: 1 },
              objectFit: "contain",
            }}
          />
        )}
        <Stack
          spacing={{ xs: 0.5, md: 1 }}
          sx={{
            minWidth: 0,
            textAlign: { xs: "end", md: "start" },
            alignItems: { xs: "flex-end", md: "stretch" },
          }}
        >
          <Typography
            component="h5"
            variant="h5"
            sx={{
              fontSize: { xs: 18, sm: 22, md: 26, xl: 32 },
              fontWeight: 400,
              color: (theme) => theme.vars.palette.app.gray[400],
              margin: 0,
              textTransform: "capitalize",
              lineHeight: 1.15,
              letterSpacing: "normal",
            }}
          >
            {weather?.description}
          </Typography>
          <Typography
            component="span"
            variant="body1"
            sx={{
              fontSize: { xs: 13, md: 16 },
              fontWeight: 400,
              color: (theme) => theme.vars.palette.app.gray[400],
              lineHeight: "normal",
              letterSpacing: "normal",
            }}
          >
            {`${t("dashboard.weather.feelsLike")} ${Math.round(data.main.feels_like)} °C`}
          </Typography>
        </Stack>
      </Stack>
    </CurrentWeatherSummaryCard>
  );
}

export default CurrentWeatherSummary;
