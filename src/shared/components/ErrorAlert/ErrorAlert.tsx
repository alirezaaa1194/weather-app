import { Refresh } from "@mui/icons-material";
import { Alert, AlertTitle, Button, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

function ErrorAlert({ refetch, title, description }: { refetch: () => void; title: string; description?: string }) {
  const { t } = useTranslation();

  return (
    <Stack
      spacing={2}
      sx={{
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px 0",
      }}
    >
      <Alert severity="error" variant="outlined" sx={{ borderRadius: "16px", width: "100%", maxWidth: 420 }}>
        <AlertTitle>{title}</AlertTitle>
        {description}
      </Alert>
      <Button
        variant="contained"
        color="primary"
        size="small"
        startIcon={<Refresh />}
        onClick={() => refetch()}
        sx={{ borderRadius: "50px", textTransform: "none" }}
      >
        {t("common.retry")}
      </Button>
    </Stack>
  );
}

export default ErrorAlert;
