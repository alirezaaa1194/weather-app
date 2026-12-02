import { Paper } from "@mui/material";

function CurrentWeatherSummaryCard({ children }: { children: React.ReactNode }) {
  return (
    <Paper
      elevation={0}
      sx={{
        height: 274,
        backgroundColor: (theme) => theme.vars.palette.app.gray[200],
        borderRadius: 6,
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        minWidth: 0,
        boxSizing: "border-box",
        "@media (max-width:900px)": {
          height: "auto",
          minHeight: 240,
          padding: "18px 20px",
        },
        "@media (max-width:640px)": {
          flexDirection: "column-reverse",
          alignItems: "stretch",
          height: "fit-content",
          gap: 1.75,
          padding: "18px 16px",
          borderRadius: "20px",
        },
        "@media (max-width:360px)": {
          padding: "14px 12px",
          gap: 1.25,
        },
      }}
    >
      {children}
    </Paper>
  );
}

export default CurrentWeatherSummaryCard;
