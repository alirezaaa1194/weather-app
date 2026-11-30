import { useTranslation } from "react-i18next";
import "./DashboardPageLoading.css";

export default function DashboardPageLoading() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-loading" aria-busy="true" aria-live="polite" role="status">
      <div className="dashboard-loading__spinner">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <p className="dashboard-loading__text">{t('common.loading')}</p>
    </div>
  );
}
