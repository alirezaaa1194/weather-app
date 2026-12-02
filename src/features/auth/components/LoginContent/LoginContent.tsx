import { Box, Paper, Stack, Typography } from "@mui/material";
import image1 from "@/assets/images/Moon-cloud-mid-rain.png";
import image2 from "@/assets/images/Sun-cloud-angled-rain.png";
import image3 from "@/assets/images/Moon-cloud-fast-wind.png";
import LanguageSwitcher from "@/features/auth/components/LanguageSwitcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import LoginForm from "@/features/auth/components/LoginContent/LoginForm/LoginForm";

function LoginContent() {
  const { t } = useTranslation();

  return (
    <Stack
      spacing={5}
      sx={{
        width: "100%",
        height: "100svh",
        alignItems: "center",
        justifyContent: "center",
        padding: 3,
        "@media (max-width:768px)": {
          justifyContent: "flex-start",
        },
        "@media (max-width:800px) and (orientation: landscape)": {
          padding: 3,
        },
      }}
    >
      <title>{t("auth.title")}</title>
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 960,
          height: 560,
          display: "flex",
          backgroundColor: (theme) => theme.vars.palette.app.gray.a200,
          borderRadius: "12px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.25)",
          overflow: "hidden",
          "@media (max-width:768px)": {
            height: "50svh",
          },
          "@media (max-width:800px) and (orientation: landscape)": {
            height: "100svh",
          },
        }}
      >
        <Stack
          sx={{
            flexGrow: 1,
            maxWidth: 506,
            height: "100%",
            padding: "102px 60px",
            alignItems: "center",
            justifyContent: "center",
            "@media (max-width:1024px)": {
              maxWidth: "50%",
              padding: "102px 20px",
            },
            "@media (max-width:768px)": {
              padding: "20px",
              maxWidth: "100%",
            },
            "@media (max-width:800px) and (orientation: landscape)": {
              padding: "20px",
            },
          }}
        >
          <Stack spacing={4} sx={{ width: "100%", height: "100%", alignItems: "center" }}>
            <Typography component="h1" variant="h5" sx={{ fontSize: 25, fontWeight: 700, lineHeight: "100%", letterSpacing: "normal", color: "text.primary" }}>
              {t("auth.login")}
            </Typography>
            <LoginForm />
          </Stack>
        </Stack>
        <Box
          sx={{
            flexGrow: 1,
            maxWidth: 454,
            backgroundColor: (theme) => theme.vars.palette.app.gray.a100,
            position: "relative",
            "@media (max-width:1024px)": {
              maxWidth: "50%",
            },
            "@media (max-width:768px)": {
              display: "none",
            },
          }}
        >
          <Box
            component="img"
            src={image1}
            alt="Image 1"
            sx={{
              position: "absolute",
              filter: "drop-shadow(-12px 51px 32px rgba(18, 6, 67, 0.4))",
              top: 56,
              right: 44,
              "@media (max-width:1024px)": {
                width: 160,
                height: 160,
              },
            }}
          />
          <Box
            component="img"
            src={image2}
            alt="Image 2"
            sx={{
              position: "absolute",
              filter: "drop-shadow(-12px 51px 32px rgba(18, 6, 67, 0.4))",
              top: 0,
              bottom: 0,
              margin: "auto 0",
              left: 35,
              "@media (max-width:1024px)": {
                width: 160,
                height: 160,
              },
            }}
          />
          <Box
            component="img"
            src={image3}
            alt="Image 3"
            sx={{
              position: "absolute",
              filter: "drop-shadow(-12px 51px 32px rgba(18, 6, 67, 0.4))",
              bottom: 56,
              right: 44,
              "@media (max-width:1024px)": {
                width: 160,
                height: 160,
              },
            }}
          />
        </Box>
      </Paper>
      <LanguageSwitcher />
    </Stack>
  );
}

export default LoginContent;
