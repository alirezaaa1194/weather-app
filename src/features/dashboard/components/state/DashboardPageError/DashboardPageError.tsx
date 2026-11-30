import { Alert, AlertTitle, Button, Box } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useRevalidator } from "react-router";
import { useTranslation } from "react-i18next";
import "./DashboardPageError.css";

export default function DashboardPageError() {
  const revalidator = useRevalidator();
  const { t } = useTranslation();

  const handleRetry = () => {
    if (revalidator.state === "idle") {
      revalidator.revalidate();
    }
  };

  return (
    <Box className="dashboard-error" role="alert">
      <Alert
        severity="error"
        variant="outlined"
        sx={{ borderRadius: "16px", width: "100%", maxWidth: 480 }}
        action={
          <Button color="inherit" size="small" startIcon={<RefreshIcon />} onClick={handleRetry} disabled={revalidator.state !== "idle"} sx={{ textTransform: "none", borderRadius: "50px" }}>
            {t("common.retry")}
          </Button>
        }
      >
        <AlertTitle>{t("dashboard.error.title")}</AlertTitle>
        {t("dashboard.error.description")}
      </Alert>
    </Box>
  );
}
