import type { AppLanguageType, AppDirectionType } from "@/types";

type LanguageConfig = {
  direction: AppDirectionType;
  fontFamily: string;
};

export const LANGUAGE_CONFIG: Record<AppLanguageType, LanguageConfig> = {
  fa: {
    direction: "rtl",
    fontFamily: "Vazirmatn",
  },
  en: {
    direction: "ltr",
    fontFamily: "Roboto",
  },
};
