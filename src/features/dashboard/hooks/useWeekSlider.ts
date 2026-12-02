import { use } from "react";
import { useQuery } from "@tanstack/react-query";

import { CityContext } from "@/contexts/cityContext/cityContext";
import { getWeatherForecast } from "../services/week-slider.services";
import { normalizeWeatherForecast } from "../services/dashboard.services";

export const useWeatherForecast = () => {
  const { selectedCity } = use(CityContext);

  const latitude = selectedCity?.lat;
  const longitude = selectedCity?.lon;

  return useQuery({
    queryKey: ["weather-forecast", latitude, longitude],

    queryFn: async () => {
      const response = await getWeatherForecast(latitude!, longitude!);

      return normalizeWeatherForecast(response);
    },

    enabled: latitude != null && longitude != null,

    staleTime: 1000 * 60 * 30,
  });
};
