import axios from "axios";

export const openMeteoArchiveApi = axios.create({
  baseURL: "https://archive-api.open-meteo.com/v1",
});

export const openMeteoForecastApi = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
});
