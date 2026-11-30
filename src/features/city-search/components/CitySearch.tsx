import { Autocomplete, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import { use, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useCitySearch } from "../hooks/useCitySearch";
import { saveCurrentCityInLocalStorage } from "../services/city-search.services";
import { CityContext } from "../../../contexts/cityContext/cityContext";
import type { CityType } from "@/types";
import "./CitySearch.css";

function CitySearch() {
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearch = useDebounce(searchValue, 500);
  const { data = [], isFetching } = useCitySearch(debouncedSearch);
  const { setSelectedCity } = use(CityContext);

  return (
    <div className="search">
      <Autocomplete
        className="city-autocomplete"
        disablePortal
        size="small"
        options={data}
        loading={isFetching}
        inputValue={searchValue}
        onInputChange={(_, newValue) => {
          setSearchValue(newValue);
        }}
        getOptionLabel={(option: any) => `${option.name}, ${option.country}`}
        isOptionEqualToValue={(option, value) => option.lat === value.lat && option.lon === value.lon}
        filterOptions={(options) => options}
        noOptionsText={t("layout.header.noData")}
        loadingText={t("layout.header.loading")}
        renderInput={(params) => <TextField {...params} label={t("layout.header.search")} />}
        onChange={(_, newValue) => {
          if (newValue) {
            setSelectedCity(newValue as CityType);
            saveCurrentCityInLocalStorage(newValue as CityType);
          }
        }}
      />
    </div>
  );
}

export default CitySearch;
