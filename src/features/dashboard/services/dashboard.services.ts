import i18n from "@/i18n";
import { getFromLocalStorage, setToLocalStorage } from "@/services/localStorage";
import type { AppLanguageType } from "@/types";
import { getCurrentCity, searchCities } from "../../city-search/api/city-search.api";
import { openMeteoArchiveApi } from "../../../shared/api/open-meteo";
import type { HistoricalWeatherResponse, TemperatureChartItem } from "../components/TemperatureChart/TemperatureChart.types";
import type { WeatherForecastItem, WeatherForecastResponse } from "../components/WeekSlider/WeekSlider.types";

export const initializeCity = async () => {
  const savedCity = getFromLocalStorage("current-city");

  if (savedCity) {
    return savedCity;
  }

  try {
    const currentCity = await getCurrentCity();
    setToLocalStorage("current-city", currentCity);
    return currentCity;
  } catch {
    const data = await searchCities("Tehran,IR", (i18n.resolvedLanguage || "en") as AppLanguageType);
    if (!data.length) throw new Error("Tehran not found");
    const tehran = data[0];
    setToLocalStorage("current-city", tehran);
    return tehran;
  }
};

export const getHistoricalWeather = async (lat: number, lon: number, startDate: string, endDate: string) => {
  const { data } = await openMeteoArchiveApi.get<HistoricalWeatherResponse>("/archive", {
    params: {
      latitude: lat,
      longitude: lon,
      start_date: startDate,
      end_date: endDate,
      daily: "temperature_2m_mean",
      timezone: "auto",
    },
  });

  return data;
};

export const getLast12MonthsRange = () => {
  const now = new Date();
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
  const start = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - 11, 1));

  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
};

export const normalizeTemperatureChartData = (data: HistoricalWeatherResponse, lang: AppLanguageType): TemperatureChartItem[] => {
  const monthlyData = new Map<string, { total: number; count: number }>();
  data.daily.time.forEach((date, index) => {
    const temperature = data.daily.temperature_2m_mean[index];
    if (temperature == null) return;
    const monthKey = date.slice(0, 7);
    const current = monthlyData.get(monthKey) ?? {
      total: 0,
      count: 0,
    };
    current.total += temperature;
    current.count += 1;
    monthlyData.set(monthKey, current);
  });

  const formatter = new Intl.DateTimeFormat(lang === "fa" ? "fa-IR-u-ca-persian" : "en-US", { month: "short" });

  return Array.from(monthlyData.entries()).map(([monthKey, value]) => {
    const date = new Date(`${monthKey}-15T12:00:00Z`);

    return {
      id: monthKey,
      name: formatter.format(date),
      temp: Math.round(value.total / value.count),
    };
  });
};

export const normalizeWeatherForecast = (data: WeatherForecastResponse): WeatherForecastItem[] => {
  return data.daily.time.map((date, index) => ({
    date,
    weatherCode: data.daily.weather_code[index],
    maxTemp: Math.round(data.daily.temperature_2m_max[index]),
    minTemp: Math.round(data.daily.temperature_2m_min[index]),
    precipitationProbability: data.daily.precipitation_probability_max[index],
  }));
};
