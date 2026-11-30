import { Refresh } from "@mui/icons-material";
import { Alert, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

function CurrentWeatherSummaryError({ refetch }: { refetch: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="now-temp-section">
      <div className="state-box state-box--column">
        <Alert severity="error" variant="outlined" sx={{ borderRadius: "16px", width: "100%", maxWidth: 420 }}>
          {t("dashboard.weather.error")}
        </Alert>
        <Button variant="contained" size="small" startIcon={<Refresh />} onClick={() => refetch()} sx={{ borderRadius: "50px", textTransform: "none" }}>
          {t("common.retry")}
        </Button>
      </div>
    </div>
  );
}

export default CurrentWeatherSummaryError;
