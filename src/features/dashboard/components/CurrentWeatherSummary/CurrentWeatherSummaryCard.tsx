import { Paper } from "@mui/material";

function CurrentWeatherSummaryCard({ children }: { children: React.ReactNode }) {
  return (
    <Paper
      elevation={0}
      sx={{
        height: { xs: "fit-content", md: "auto", xl: 274 },
        minHeight: { xs: 240, xl: "auto" },
        backgroundColor: (theme) => theme.vars.palette.app.gray[200],
        borderRadius: { xs: "20px", md: 6 },
        padding: {
          xs: "14px 12px",
          sm: "18px 16px",
          md: "18px 20px",
          xl: "20px 24px",
        },
        display: "flex",
        flexDirection: { xs: "column-reverse", md: "row" },
        alignItems: { xs: "stretch", md: "center" },
        justifyContent: "space-between",
        gap: { xs: 1.25, sm: 1.75, md: 2 },
        minWidth: 0,
        boxSizing: "border-box",
      }}
    >
      {children}
    </Paper>
  );
}

export default CurrentWeatherSummaryCard;
