import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { searchCities } from "../api/city-search.api";
import type { AppLanguageType } from "../../../types";

export const useCitySearch = (searchValue: string) => {
  const { i18n } = useTranslation();
  return useQuery({
    queryKey: ["city-search", searchValue],
    queryFn: () => searchCities(searchValue, (i18n.resolvedLanguage || "en") as AppLanguageType),
    enabled: searchValue.trim().length >= 2,
    staleTime: 1000 * 60 * 5,
  });
};
