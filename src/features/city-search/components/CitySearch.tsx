import { Autocomplete, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import { use, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useCitySearch } from "../hooks/useCitySearch";
import { saveCurrentCityInLocalStorage } from "../services/city-search.services";
import { CityContext } from "@/contexts/cityContext/cityContext";
import type { CityType } from "@/types";

function CitySearch() {
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearch = useDebounce(searchValue, 500);
  const { data = [], isFetching } = useCitySearch(debouncedSearch);
  const { setSelectedCity } = use(CityContext);

  return (
    <Autocomplete
      disablePortal
      size="small"
      options={data}
      loading={isFetching}
      inputValue={searchValue}
      onInputChange={(_, newValue) => {
        setSearchValue(newValue);
      }}
      getOptionLabel={(option: CityType) => `${option.name}, ${option.country}`}
      isOptionEqualToValue={(option, value) => option.lat === value.lat && option.lon === value.lon}
      filterOptions={(options) => options}
      noOptionsText={t("layout.header.noData")}
      loadingText={t("layout.header.loading")}
      renderInput={(params) => (
        <TextField
          {...params}
          label={t("layout.header.search")}
          sx={{
            width: 295,
            "@media (max-width:768px)": {
              width: 200,
            },
            "& .MuiOutlinedInput-root": {
              borderRadius: "4px",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: (theme) => theme.vars.palette.app.gray.a300,
            },
            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: (theme) => theme.vars.palette.app.primary,
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: (theme) => theme.vars.palette.app.primary,
            },
          }}
        />
      )}
      onChange={(_, newValue) => {
        if (newValue) {
          setSelectedCity(newValue as CityType);
          saveCurrentCityInLocalStorage(newValue as CityType);
        }
      }}
      slotProps={{
        paper: {
          sx: {
            backgroundColor: (theme) => theme.vars.palette.app.gray.a200,
            marginTop: "6px",
            borderRadius: "8px",
          },
        },
      }}
    />
  );
}

export default CitySearch;
