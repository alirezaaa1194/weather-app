import { Box, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import appLogo from "/app-logo.png";
import SettingDropdown from "@/features/setting-dropdown/components/SettingDropdown";
import CitySearch from "@/features/city-search/components/CitySearch";

function Header() {
  const { t } = useTranslation();

  return (
    <Box
      component="header"
      sx={{
        width: "100%",
        position: "relative",
        zIndex: 99,
        backgroundColor: (theme) => theme.vars.palette.app.gray[900],
        boxShadow: (theme) => `0px 4px 10px 0 ${theme.vars.palette.app.gray.a400}`,
      }}
    >
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "var(--layout-max-width)",
          height: { xs: 60, lg: 80 },
          margin: "0 auto",
          padding: {
            xs: "12px 16px",
            lg: "12px var(--layout-padding-x)",
          },
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Box
            component="img"
            src={appLogo}
            alt="weather app dashboard"
            sx={{
              width: { xs: 40, lg: 56 },
              height: { xs: 40, lg: 56 },
              borderRadius: "100%",
              objectFit: "cover",
            }}
          />
          <Typography
            component="h4"
            variant="body2"
            sx={{
              color: (theme) => theme.vars.palette.app.gray[400],
              lineHeight: "150%",
              letterSpacing: "normal",
              display: { xs: "none", lg: "block" },
            }}
          >
            {t("layout.header.brandTitle")}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2.5} sx={{ alignItems: "center" }}>
          <CitySearch />
          <SettingDropdown />
        </Stack>
      </Stack>
    </Box>
  );
}

export default Header;
