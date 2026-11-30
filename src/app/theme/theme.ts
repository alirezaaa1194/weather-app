import { createTheme } from "@mui/material/styles";

import type { AppLanguageType } from "@/types";
import { LANGUAGE_CONFIG } from "@/shared/config/languages";

export const getAppTheme = (language: AppLanguageType) => {
  const { direction, fontFamily } = LANGUAGE_CONFIG[language];

  return createTheme({
    cssVariables: {
      colorSchemeSelector: "class",
    },
    colorSchemes: {
      light: {
        palette: {
          mode: "light",
        },
      },
      dark: {
        palette: {
          mode: "dark",
        },
      },
    },
    direction,
    typography: {
      fontFamily,
    },
  });
};
