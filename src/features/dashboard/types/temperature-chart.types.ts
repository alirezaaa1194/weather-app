export interface HistoricalWeatherResponse {
  daily: {
    time: string[];
    temperature_2m_mean: number[];
  };
}

export interface TemperatureChartItem {
  id: string;
  temp: number;
  name: string;
}
