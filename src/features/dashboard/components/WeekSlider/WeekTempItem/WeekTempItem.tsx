import { useTranslation } from "react-i18next";
import { getWeatherIcon } from "../WeekSlider.services";
import "./WeekTempItem.css";
import type { WeekTempItemProps } from "./WeekTempItem.types";

function WeekTempItem({ date, weatherCode, maxTemp, isToday }: WeekTempItemProps) {
  const { t, i18n } = useTranslation();
  const WeatherIcon = getWeatherIcon(weatherCode);
  const locale = i18n.resolvedLanguage === "fa" ? "fa-IR-u-ca-persian" : "en-US";
  const dayName = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));

  return (
    <div className="week-item">
      <h6 className="week-day-label">{isToday ? t("common.today") : dayName}</h6>
      <img src={WeatherIcon} alt="sun cloud" className="temp-pic" />
      <h6 className="week-temp-label">{maxTemp}°C</h6>
    </div>
  );
}

export default WeekTempItem;
