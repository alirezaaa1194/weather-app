import { CalendarMonthOutlined, EmailOutlined } from "@mui/icons-material";
import { Box, Stack, Typography } from "@mui/material";
import nadinSoftLogo from "/nadinsoft-logo.png";
import { useTranslation } from "react-i18next";
import { formatDateTime } from "@/services/formatDateTime";
import type { AppLanguageType } from "@/types";

function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        background: (theme) => `linear-gradient(to right, ${theme.vars.palette.app.gray.a200}, ${theme.vars.palette.app.gray.a100}, ${theme.vars.palette.app.gray[900]})`,
      }}
    >
      <Stack
        direction={{ xs: "column-reverse", lg: "row" }}
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "var(--layout-max-width)",
          minHeight: 106,
          margin: "0 auto",
          padding: {
            xs: "28px 16px",
            lg: "28px var(--layout-padding-x)",
          },
        }}
      >
        <Stack
          direction={{ xs: "column", lg: "row" }}
          spacing={1.5}
          sx={{
            alignItems: "center",
          }}
        >
          <Box component="img" src={nadinSoftLogo} alt="nadin soft" sx={{ width: 50, height: 50, objectFit: "cover" }} />
          <Typography variant="body2" sx={{ lineHeight: "24px", letterSpacing: "normal", color: (theme) => theme.vars.palette.app.gray[400] }}>
            {t("layout.footer.copyright")}
          </Typography>
        </Stack>

        <Stack
          direction={{ xs: "column", lg: "row" }}
          spacing={{ xs: 0.5, lg: 5 }}
          sx={{
            alignItems: "center",
          }}
        >
          <Stack component="span" direction="row" spacing={0.5} sx={{ alignItems: "center", color: (theme) => theme.vars.palette.app.gray[400] }}>
            <EmailOutlined />
            <Typography variant="body2" sx={{ lineHeight: "24px", letterSpacing: "normal" }}>
              {t("layout.footer.email")}
            </Typography>
          </Stack>
          <Stack component="span" direction="row" spacing={0.5} sx={{ alignItems: "center", color: (theme) => theme.vars.palette.app.gray[400] }}>
            <CalendarMonthOutlined />
            <Typography variant="body2" sx={{ lineHeight: "24px", letterSpacing: "normal" }}>
              {formatDateTime(new Date(), i18n.resolvedLanguage as AppLanguageType)}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}

export default Footer;
