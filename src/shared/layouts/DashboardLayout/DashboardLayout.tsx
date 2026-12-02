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
          maxWidth: "var(--layout-max-width)",
          margin: "0 auto",
          padding: "28px var(--layout-padding-x)",
          "@media (max-width:768px)": {
            padding: "16px var(--layout-padding-x)",
          },
        }}
      >
        {children}
      </Box>
      <Footer />
    </Stack>
  );
}

export default DashboardLayout;
