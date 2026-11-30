import { Refresh } from "@mui/icons-material";
import { Alert, AlertTitle, Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import "./ErrorAlert.css";

function ErrorAlert({ refetch, title, description }: { refetch: () => void; title: string; description?: string }) {
  const { t } = useTranslation();

  return (
    <div className="state-box">
      <Alert severity="error" variant="outlined" className="alert">
        <AlertTitle>{title}</AlertTitle>
        {description}
      </Alert>
      <Button variant="contained" color="primary" size="small" startIcon={<Refresh />} onClick={() => refetch()} className="error-btn">
        {t("common.retry")}
      </Button>
    </div>
  );
}

export default ErrorAlert;
