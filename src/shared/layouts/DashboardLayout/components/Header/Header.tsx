import { useTranslation } from "react-i18next";
import appLogo from "/app-logo.png";
import SettingDropdown from "@/features/setting-dropdown/SettingDropdown";
import CitySearch from "@/features/city-search/components/CitySearch";
import "./Header.css";

function Header() {
  const { t } = useTranslation();

  return (
    <header className="header">
      <div className="header-wrapper">
        <div className="brand-section">
          <img src={appLogo} alt="weather app dashboard" className="logo-image" />
          <h4 className="brand-title">{t("layout.header.brandTitle")}</h4>
        </div>
        <div className="setting-section">
          <CitySearch />
          <SettingDropdown />
        </div>
      </div>
    </header>
  );
}

export default Header;
