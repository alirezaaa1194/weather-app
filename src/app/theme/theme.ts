import { createTheme } from "@mui/material/styles";
import robotoFont from "@/assets/fonts/roboto/Roboto-Regular.ttf";
import vazirmatnFont from "@/assets/fonts/vazirmatn/Vazirmatn.ttf";
import type { AppLanguageType } from "@/types";
import { LANGUAGE_CONFIG } from "@/shared/config/languages";

export interface AppGrayScale {
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  a100: string;
  a200: string;
  a300: string;
  a400: string;
  a500: string;
}

export interface AppPalette {
  info: string;
  primary: string;
  surfaceNeutral: string;
  gray: AppGrayScale;
}

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xxl: true;
  }

  interface CssThemeVariables {
    enabled: true;
  }

  interface Palette {
    app: AppPalette;
  }

  interface PaletteOptions {
    app?: AppPalette;
  }
}

export const appBreakpoints = {
  xs: 0,
  sm: 360,
  md: 640,
  lg: 768,
  xl: 900,
  xxl: 1024,
} as const;

const fontFaces = `
  @font-face {
    font-family: "Vazirmatn";
    src: url("${vazirmatnFont}") format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: "Roboto";
    src: url("${robotoFont}") format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
`;

const sharedAppPalette = {
  info: "#2196f3",
  primary: "#009cd8",
  surfaceNeutral: "#8895a0",
};

const lightAppPalette: AppPalette = {
  ...sharedAppPalette,
  gray: {
    100: "#cdd9e0",
    200: "#e1e9ee",
    300: "#f3fafe",
    400: "#003464",
    500: "#000000",
    600: "#050f24",
    700: "#f3fafe",
    800: "#ccdddd",
    900: "#f3fafe",
    a100: "#ccdddd9e",
    a200: "#f3fafe",
    a300: "#bbc1c4",
    a400: "#00000026",
    a500: "#1b2767",
  },
};

const darkAppPalette: AppPalette = {
  ...sharedAppPalette,
  gray: {
    100: "#3f4861",
    200: "#292f45",
    300: "#151d32",
    400: "#f3f4f7",
    500: "#f3f4f7",
    600: "#f3f4f7",
    700: "#292f45",
    800: "#3f4861",
    900: "#151d32",
    a100: "#404961",
    a200: "#292f45",
    a300: "#757575",
    a400: "#a6a5a526",
    a500: "#f3f4f7",
  },
};

export const getAppTheme = (language: AppLanguageType) => {
  const { direction, fontFamily } = LANGUAGE_CONFIG[language];

  return createTheme({
    breakpoints: {
      values: appBreakpoints,
    },
    cssVariables: {
      colorSchemeSelector: "class",
    },
    colorSchemes: {
      light: {
        palette: {
          mode: "light",
          app: lightAppPalette,
        },
      },
      dark: {
        palette: {
          mode: "dark",
          app: darkAppPalette,
        },
      },
    },
    direction,
    typography: {
      fontFamily,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: fontFaces,
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: sharedAppPalette.info,
            },
          },
        },
      },
      MuiStack: {
        defaultProps: {
          useFlexGap: true,
        },
      },
    },
  });
};
