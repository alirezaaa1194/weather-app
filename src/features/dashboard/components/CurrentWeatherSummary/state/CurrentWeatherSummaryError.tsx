import { useTranslation } from "react-i18next";
import ErrorAlert from "@/shared/components/ErrorAlert/ErrorAlert";
import CurrentWeatherSummaryCard from "../CurrentWeatherSummaryCard";

function CurrentWeatherSummaryError({ refetch }: { refetch: () => void }) {
  const { t } = useTranslation();

  return (
    <CurrentWeatherSummaryCard>
      <ErrorAlert refetch={refetch} title={t("common.error")} description={t("dashboard.weather.error")} />
    </CurrentWeatherSummaryCard>
  );
}

export default CurrentWeatherSummaryError;
