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
import { useCurrentWeather } from "./useCurrentWeather";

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
        spacing={2}
        sx={{
          minWidth: 0,
          "@media (max-width:640px)": {
            flexDirection: "column-reverse",
            width: "100%",
            gap: 1.5,
            alignItems: "stretch",
          },
        }}
      >
        <Stack
          component="span"
          direction="row"
          spacing={1}
          sx={{
            width: "fit-content",
            maxWidth: "100%",
            alignItems: "center",
            padding: "10px 20px 10px 13px",
            borderRadius: "50px",
            backgroundColor: "#cdd9e0",
            color: "#3d4852",
            fontSize: 16,
            fontWeight: 400,
            lineHeight: "100%",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            "& svg": {
              flexShrink: 0,
            },
            "@media (max-width:640px)": {
              padding: "8px 16px 8px 12px",
              fontSize: 14,
              gap: 0.75,
              alignSelf: "flex-start",
            },
            "@media (max-width:360px)": {
              fontSize: 12,
              padding: "6px 12px 6px 10px",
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
            "@media (max-width:640px)": {
              order: 2,
              alignItems: "flex-start",
            },
          }}
        >
          <Typography
            component="h4"
            variant="h4"
            sx={{
              fontSize: 32,
              fontWeight: 500,
              margin: 0,
              lineHeight: 1.15,
              letterSpacing: "normal",
              "@media (max-width:900px)": { fontSize: 26 },
              "@media (max-width:640px)": { fontSize: 22 },
              "@media (max-width:360px)": { fontSize: 18 },
            }}
          >
            {new Date((data.dt + data.timezone) * 1000).toLocaleDateString(language, {
              weekday: "long",
              timeZone: "UTC",
            })}
          </Typography>
          <Stack
            direction="row"
            spacing={2.5}
            sx={{
              alignItems: "center",
              flexWrap: "wrap",
              "@media (max-width:640px)": {
                gap: 1.5,
                fontSize: 12,
              },
            }}
          >
            <Typography component="span" variant="body2" sx={{ fontSize: 14, fontWeight: 400, lineHeight: "normal", letterSpacing: "normal", "@media (max-width:640px)": { fontSize: 12 } }}>
              {new Date((data.dt + data.timezone) * 1000).toLocaleDateString(language, {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })}
            </Typography>
            <Typography component="span" variant="body2" sx={{ fontSize: 14, fontWeight: 400, lineHeight: "normal", letterSpacing: "normal", "@media (max-width:640px)": { fontSize: 12 } }}>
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
            "@media (max-width:640px)": {
              order: 1,
              flexDirection: "row",
              alignItems: "baseline",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "6px 12px",
            },
          }}
        >
          <Typography
            component="h4"
            variant="h3"
            sx={{
              fontSize: 40,
              fontWeight: 500,
              margin: 0,
              lineHeight: 1.1,
              letterSpacing: "normal",
              "@media (max-width:900px)": { fontSize: 34 },
              "@media (max-width:640px)": { fontSize: 32 },
              "@media (max-width:360px)": { fontSize: 26 },
            }}
          >
            {`${Math.round(data.main.temp)} °C`}
          </Typography>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", "@media (max-width:640px)": { gap: 1.5 } }}>
            <Typography
              component="span"
              variant="body2"
              sx={{
                color: (theme) => theme.vars.palette.app.gray[400],
                fontSize: 14,
                fontWeight: 400,
                lineHeight: "normal",
                letterSpacing: "normal",
                "@media (max-width:640px)": { fontSize: 12 },
              }}
            >
              {t("dashboard.weather.high")}: {Math.round(data.main.temp_max)}°
            </Typography>
            <Typography
              component="span"
              variant="body2"
              sx={{
                color: (theme) => theme.vars.palette.app.gray[400],
                fontSize: 14,
                fontWeight: 400,
                lineHeight: "normal",
                letterSpacing: "normal",
                "@media (max-width:640px)": { fontSize: 12 },
              }}
            >
              {t("dashboard.weather.low")}: {Math.round(data.main.temp_min)}°
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      <Stack
        sx={{
          alignItems: "flex-start",
          flexShrink: 0,
          "@media (max-width:640px)": {
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1.5,
            paddingBottom: 1.5,
            borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
          },
        }}
      >
        {weather && (
          <Box
            component="img"
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
            sx={{
              width: 200,
              height: 115,
              objectFit: "contain",
              "@media (max-width:900px)": { width: 150, height: 100 },
              "@media (max-width:640px)": { width: 84, height: 84, flexShrink: 0 },
              "@media (max-width:360px)": { width: 64, height: 64 },
            }}
          />
        )}
        <Stack
          spacing={1}
          sx={{
            minWidth: 0,
            "@media (max-width:640px)": {
              gap: 0.5,
              textAlign: "end",
              alignItems: "flex-end",
            },
          }}
        >
          <Typography
            component="h5"
            variant="h5"
            sx={{
              fontSize: 32,
              fontWeight: 400,
              color: (theme) => theme.vars.palette.app.gray[400],
              margin: 0,
              textTransform: "capitalize",
              lineHeight: 1.15,
              letterSpacing: "normal",
              "@media (max-width:900px)": { fontSize: 26 },
              "@media (max-width:640px)": { fontSize: 22 },
              "@media (max-width:360px)": { fontSize: 18 },
            }}
          >
            {weather?.description}
          </Typography>
          <Typography
            component="span"
            variant="body1"
            sx={{
              fontSize: 16,
              fontWeight: 400,
              color: (theme) => theme.vars.palette.app.gray[400],
              lineHeight: "normal",
              letterSpacing: "normal",
              "@media (max-width:640px)": { fontSize: 13 },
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
