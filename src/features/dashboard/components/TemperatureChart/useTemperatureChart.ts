import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { CityContext } from "@/contexts/cityContext/cityContext";
import type { AppLanguageType } from "@/types";
import { getHistoricalWeather, getLast12MonthsRange, normalizeTemperatureChartData } from "../../services/dashboard.services";
export const useTemperatureChart = (lang: AppLanguageType) => {
  const { selectedCity } = use(CityContext);
  const { startDate, endDate } = getLast12MonthsRange();

  const latitude = selectedCity?.lat;
  const longitude = selectedCity?.lon;

  return useQuery({
    queryKey: ["temperature-chart", latitude, longitude, startDate, endDate, lang],

    queryFn: async () => {
      const response = await getHistoricalWeather(latitude!, longitude!, startDate, endDate);

      return normalizeTemperatureChartData(response, lang);
    },

    enabled: latitude != null && longitude != null,

    staleTime: 1000 * 60 * 60 * 24,
  });
};
