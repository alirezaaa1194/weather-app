import image1 from "@/assets/images/Moon-cloud-mid-rain.png";
import image2 from "@/assets/images/Sun-cloud-angled-rain.png";
import image3 from "@/assets/images/Moon-cloud-fast-wind.png";
import LanguageSwitcher from "@/features/auth/components/LanguageSwitcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import LoginForm from "@/features/auth/components/LoginContent/LoginForm/LoginForm";
import "./LoginContent.css";

function LoginContent() {
  const { t } = useTranslation();

  return (
    <div className="container">
      <title>{t("auth.title")}</title>
      <div className="form-container">
        <div className="form-section">
          <div className="form-content">
            <h1 className="form-title">{t("auth.login")}</h1>
            <LoginForm />
          </div>
        </div>
        <div className="pictures-section">
          <img src={image1} alt="Image 1" className="image-1" />
          <img src={image2} alt="Image 2" className="image-2" />
          <img src={image3} alt="Image 3" className="image-3" />
        </div>
      </div>
      <div className="language-selector">
        <LanguageSwitcher />
      </div>
    </div>
  );
}

export default LoginContent;
