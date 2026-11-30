import WeekSlider from "../WeekSlider/WeekSlider";
import TemperatureChart from "../TemperatureChart/TemperatureChart";
import CurrentWeatherSummary from "../CurrentWeatherSummary/CurrentWeatherSummary";
import { useTranslation } from "react-i18next";
import "./DashboardContent.css";

function DashboardContent() {
  const { t } = useTranslation();
  return (
    <div className="dashboard-container">
      <title>{t('dashboard.title')}</title>
      <div className="summary-section">
        <CurrentWeatherSummary />
        <div className="chart-section">
          <TemperatureChart />
        </div>
      </div>
      <div className="weeks-status-section">
        <h5 className="slider-title">{t("dashboard.slider.title")}</h5>
        <WeekSlider />
      </div>
    </div>
  );
}

export default DashboardContent;
