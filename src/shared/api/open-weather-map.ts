import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_OPENWEATHER_BASE_URL,
  timeout: 15000,
  params: {
    appid: import.meta.env.VITE_OPENWEATHER_API_KEY,
  },
});

export default api;
