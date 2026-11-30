import { useTranslation } from "react-i18next";

function CurrentWeatherSummaryEmpty() {
  const { t } = useTranslation();

  return (
    <div className="now-temp-section">
      <div className="state-box state-box--center">{t("dashboard.weather.noData")}</div>
    </div>
  );
}

export default CurrentWeatherSummaryEmpty;
