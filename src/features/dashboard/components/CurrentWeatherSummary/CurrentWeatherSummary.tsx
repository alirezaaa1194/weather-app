import { LocationOn } from "@mui/icons-material";
import { use } from "react";
import { CityContext } from "@/contexts/cityContext/cityContext";
import { useTranslation } from "react-i18next";
import type { AppLanguageType } from "@/types";
import CurrentWeatherSummaryLoading from "./state/CurrentWeatherSummaryLoading";
import CurrentWeatherSummaryError from "./state/CurrentWeatherSummaryError";
import CurrentWeatherSummaryEmpty from "./state/CurrentWeatherSummaryEmpty";
import "./CurrentWeatherSummary.css";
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
    <div className="now-temp-section">
      <div className="temp-box">
        <span className="location-label">
          <LocationOn />
          {selectedCity?.local_names?.[language] || selectedCity?.name}
        </span>
        <div className="date-labels">
          <h4 className="day-label">
            {new Date((data.dt + data.timezone) * 1000).toLocaleDateString(language, {
              weekday: "long",
              timeZone: "UTC",
            })}
          </h4>
          <div className="date-time">
            <span>
              {new Date((data.dt + data.timezone) * 1000).toLocaleDateString(language, {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })}
            </span>
            <span>
              {new Date((data.dt + data.timezone) * 1000).toLocaleTimeString(language, {
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "UTC",
              })}
            </span>
          </div>
        </div>
        <div className="temp-labels">
          <h4 className="temp-label">{`${Math.round(data.main.temp)} °C`}</h4>
          {
            <div className="temp-status-labels">
              <span>{t('dashboard.weather.high')}: {Math.round(data.main.temp_max)}°</span>
              <span>{t('dashboard.weather.low')}: {Math.round(data.main.temp_min)}°</span>
            </div>
          }
        </div>
      </div>
      <div className="status-box">
        {weather && <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} className="temp-status-image" alt={weather.description} />}
        <div className="status-labels">
          <h5 className="status-title">{weather?.description}</h5>
          <span className="status-desc">{`${t('dashboard.weather.feelsLike')} ${Math.round(data.main.feels_like)} °C`}</span>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeatherSummary;
