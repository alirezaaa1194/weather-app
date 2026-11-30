import { Refresh } from "@mui/icons-material";
import { Alert, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

function TemperatureChartError({ refetch }: { refetch: () => {} }) {
  const { t } = useTranslation();

  return (
    <div className="state-box state-box--column">
      <Alert severity="error" variant="outlined" sx={{ borderRadius: "16px", width: "100%", maxWidth: 420 }}>
        {t("dashboard.weather.error")}
      </Alert>
      <Button variant="contained" size="small" startIcon={<Refresh />} onClick={() => refetch()} sx={{ borderRadius: "50px", textTransform: "none" }}>
        {t("common.retry")}
      </Button>
    </div>
  );
}

export default TemperatureChartError;
