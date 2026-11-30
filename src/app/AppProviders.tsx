import { useTranslation } from "react-i18next";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider } from "@emotion/react";
import { LANGUAGE_CONFIG } from "@/shared/config/languages";
import { getAppTheme } from "@/app/theme/theme";
import { ltrCache, rtlCache } from "@/app/theme/emotion-cache";
import type { AppLanguageType } from "@/types";
import { useLayoutEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function AppProviders({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage ?? i18n.language;
  const language: AppLanguageType = currentLanguage?.startsWith("fa") ? "fa" : "en";
  const { direction } = LANGUAGE_CONFIG[language];
  const theme = getAppTheme(language);
  const cache = direction === "rtl" ? rtlCache : ltrCache;

  useLayoutEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
  }, [direction, language]);

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <CacheProvider value={cache}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
          <ReactQueryDevtools initialIsOpen={false} />
        </ThemeProvider>
      </CacheProvider>
    </QueryClientProvider>
  );
}
