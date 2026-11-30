import { useRevalidator } from "react-router";
import { useTranslation } from "react-i18next";
import ErrorAlert from "@/shared/components/ErrorAlert/ErrorAlert";

export default function DashboardPageError() {
  const revalidator = useRevalidator();
  const { t } = useTranslation();

  const handleRetry = () => {
    if (revalidator.state === "idle") {
      revalidator.revalidate();
    }
  };

  return <ErrorAlert refetch={handleRetry} title={t("dashboard.error.title")} description={t("dashboard.error.description")} />;
}
