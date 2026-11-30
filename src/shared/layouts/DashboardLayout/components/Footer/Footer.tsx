import { CalendarMonthOutlined, EmailOutlined } from "@mui/icons-material";
import nadinSoftLogo from "/nadinsoft-logo.png";
import { useTranslation } from "react-i18next";
import { formatDateTime } from "@/services/formatDateTime";
import type { AppLanguageType } from "@/types";
import "./Footer.css";

function Footer() {
  const { t, i18n } = useTranslation();
  return (
    <footer className="footer">
      <div className="footer-wrapper">
        <div className="copyright-section">
          <img src={nadinSoftLogo} alt="nadin soft" className="copyright-logo" />
          <span className="copyright-title">{t("layout.footer.copyright")}</span>
        </div>
        <div className="contact-section">
          <span className="contact-item">
            <EmailOutlined />
            {t("layout.footer.email")}
          </span>
          <span className="contact-item">
            <CalendarMonthOutlined />
            {formatDateTime(new Date(), i18n.resolvedLanguage as AppLanguageType)}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
