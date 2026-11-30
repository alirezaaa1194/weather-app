import { CartesianGrid, Tooltip, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from "recharts";
import { useTranslation } from "react-i18next";
import type { AppLanguageType } from "@/types";
import { useTemperatureChart } from "./useTemperatureChart";
import TemperatureChartLoding from "./state/TemperatureChartLoding";
import ErrorAlert from "@/shared/components/ErrorAlert/ErrorAlert";
import "./TemperatureChart.css";

export default function TemperatureChart() {
  const { t, i18n } = useTranslation();

  const { data = [], isPending, isError, refetch } = useTemperatureChart(i18n.resolvedLanguage as AppLanguageType);

  return (
    <div className="chart-container">
      <h5 className="chart-title">{t("dashboard.chart.title")}</h5>
      <div className="chart-wrapper">
        {isPending ? (
          <TemperatureChartLoding />
        ) : isError ? (
          <ErrorAlert refetch={refetch} title={t("common.error")} description={t("dashboard.weather.error")} />
        ) : data.length === 0 ? (
          <div className="chart-status">{t("dashboard.weather.noData")}</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5b8def" />
                  <stop offset="100%" stopColor="#8a6dff" />
                </linearGradient>

                <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8a6dff" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#8a6dff" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} stroke="#ffffff" strokeOpacity={0.15} strokeDasharray="5 5" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#a0a0b0", fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#a0a0b0", fontSize: 12 }} tickFormatter={(value) => `${value}°C`} domain={["dataMin - 5", "dataMax + 5"]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#2a2f45",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value) => [`${value}°C`, t("dashboard.chart.temperature")]}
              />

              <Area type="linear" dataKey="temp" stroke="url(#strokeGradient)" strokeWidth={3} fill="url(#fillGradient)" dot={false} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
