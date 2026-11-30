import { FormControl, InputLabel, MenuItem, Select, type SelectChangeEvent } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { AppLanguageType } from "@/types";

function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  const handleChange = (event: SelectChangeEvent<AppLanguageType>) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <FormControl variant="standard" sx={{ m: 1, minWidth: 220 }}>
      <InputLabel id="language-select-label">{t("auth.language")}</InputLabel>
      <Select labelId="language-select-label" id="language-select" value={i18n.language as AppLanguageType} onChange={handleChange}>
        <MenuItem value="en">English</MenuItem>
        <MenuItem value="fa">فارسی</MenuItem>
      </Select>
    </FormControl>
  );
}

export default LanguageSwitcher;
