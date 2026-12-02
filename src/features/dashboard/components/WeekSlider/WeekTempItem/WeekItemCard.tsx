import { Paper } from "@mui/material";

function WeekItemCard({ children }: { children: React.ReactNode }) {
  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        width: "100%",
        backgroundColor: (theme) => theme.vars.palette.app.gray[100],
        maxWidth: 104,
        boxSizing: "border-box",
        borderRadius: 6,
        padding: "22px 16px",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "35px",
        userSelect: "none",
        "&:active": {
          cursor: "pointer",
        },
      }}
    >
      {children}
    </Paper>
  );
}

export default WeekItemCard;
