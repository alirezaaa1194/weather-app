import { Box, Stack } from "@mui/material";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Stack sx={{ minHeight: "100svh" }}>
      <Header />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          width: "100%",
          m: "0 auto",
          backgroundColor: (theme) => theme.vars.palette.app.gray[900],
          p: {
            xs: "16px",
            lg: "28px var(--layout-padding-x)",
          },
        }}
      >
        <Box sx={{ maxWidth: "var(--layout-max-width)", mx: "auto" }}>{children}</Box>
      </Box>
      <Footer />
    </Stack>
  );
}

export default DashboardLayout;
