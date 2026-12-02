import api from "@/shared/api/open-weather-map";
import type { AppLanguageType } from "@/types";
import type { CurrentWeatherType } from "../types/current-weather.types";

export const getCurrentWeather = async (lat: number, lon: number, lang: AppLanguageType): Promise<CurrentWeatherType> => {
  const { data } = await api.get<CurrentWeatherType>("/data/2.5/weather", {
    params: {
      lat,
      lon,
      units: "metric",
      lang,
    },
  });

  return data;
};
