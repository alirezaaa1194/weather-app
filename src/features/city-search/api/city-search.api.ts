import api from "@/shared/api/open-weather-map";
import type { AppLanguageType } from "@/types";
import type { CityType } from "@/types";

export const searchCities = async (query: string, lang: AppLanguageType): Promise<CityType[]> => {
  const { data } = await api.get<CityType[]>("/geo/1.0/direct", {
    params: {
      q: query,
      limit: 5,
      lang: lang,
    },
  });

  return data;
};

export const getCurrentCity = async (): Promise<CityType> => {
  const position = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 5 * 60 * 1000,
    });
  });

  const { latitude, longitude } = position.coords;

  const { data } = await api.get<CityType[]>("/geo/1.0/reverse", {
    params: {
      lat: latitude,
      lon: longitude,
      limit: 1,
    },
  });

  if (!data.length) {
    throw new Error("Could not find current city");
  }

  return data[0];
};
