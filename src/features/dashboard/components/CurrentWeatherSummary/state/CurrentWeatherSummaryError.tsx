import { useTranslation } from "react-i18next";
import ErrorAlert from "@/shared/components/ErrorAlert/ErrorAlert";

function CurrentWeatherSummaryError({ refetch }: { refetch: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="now-temp-section">
      <ErrorAlert refetch={refetch} title={t("common.error")} description={t("dashboard.weather.error")} />
    </div>
  );
}

export default CurrentWeatherSummaryError;
