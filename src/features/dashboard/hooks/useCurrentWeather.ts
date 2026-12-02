import { useQuery } from "@tanstack/react-query";
import type { AppLanguageType } from "@/types";
import { getCurrentWeather } from "../api/current-weather.api";
import type { CityType } from "@/types";

export const useCurrentWeather = (city: CityType | null, language: AppLanguageType) => {
  return useQuery({
    queryKey: ["current-weather", city?.lat, city?.lon, language],
    queryFn: () => getCurrentWeather(city!.lat, city!.lon, language),
    enabled: !!city,
    staleTime: 1000 * 60 * 5,
  });
};
