import { openMeteoForecastApi } from "@/shared/api/open-meteo";
import type { WeatherForecastResponse } from "../types/week-slider.types";
import cloudyThunderstormRain from "@/assets/images/Cloudy-thunderstorm-rain.png";
import moonCloudFastWind from "@/assets/images/Moon-cloud-fast-wind.png";
import rainy from "@/assets/images/Rainy.png";
import sunCloud from "@/assets/images/Sun-cloud.png";
import sunny from "@/assets/images/Sunny.png";

export const getWeatherForecast = async (lat: number, lon: number) => {
  const { data } = await openMeteoForecastApi.get<WeatherForecastResponse>("/forecast", {
    params: {
      latitude: lat,
      longitude: lon,
      daily: ["weather_code", "temperature_2m_max", "temperature_2m_min", "precipitation_probability_max"].join(","),
      forecast_days: 14,
      timezone: "auto",
    },
  });
  return data;
};

export const getWeatherIcon = (code: number): string => {
  if (code === 0) return sunny;

  if ([1, 2].includes(code)) return sunCloud;

  if ([3, 45, 48].includes(code)) return moonCloudFastWind;

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return rainy;
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return rainy;
  }

  if ([95, 96, 99].includes(code)) {
    return cloudyThunderstormRain;
  }

  return sunCloud;
};
