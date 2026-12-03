import { useLanguage } from "@/lib/language-context";

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();
  const targetLanguage = language === "ro" ? "English" : "Română";

  return (
    <button
      type="button"
      className="language-toggle"
      onClick={toggleLanguage}
      aria-label={`Switch language to ${targetLanguage}`}
    >
      <img
        src={language === "ro" ? "/flags/ro.svg" : "/flags/gb.svg"}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
    </button>
  );
}
