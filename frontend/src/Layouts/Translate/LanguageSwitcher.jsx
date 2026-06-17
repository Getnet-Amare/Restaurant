import { useTranslation } from "react-i18next";
import "./languageSwitcher.css";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="language-switcher">
      <select onChange={(e) => i18n.changeLanguage(e.target.value)}>
        <option value="en">English</option>
        <option value="am">አማርኛ</option>
      </select>
    </div>
  );
}

export default LanguageSwitcher;
