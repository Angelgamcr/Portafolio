
import en from "@/libs/i18n/en.json";
import es from "@/libs/i18n/es.json";
import { Language, Theme } from "@/types/types";
import { useEffect, useState } from "react";
import { AppContext } from "./AuthContext";
const translations: Record<string, any> = {
  es,
  en,
  // fr,
};
// Provider: Componente usa, contiene y envia las variables globales por medio del Context.
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  /**************** theme ******************/
  const [theme, setTheme] = useState<Theme>(
    (localStorage.getItem("theme") as Theme) || "light"
  );
  /**************** i18n ******************/
  const [language, setLanguage] = useState<Language>(
    (localStorage.getItem("locale") as Language) || "en"
  );

  // Cuando renderiza, los obtiene localmente
  useEffect(() => {
    const savedTheme = (localStorage.getItem("theme") as Theme) || "light";
    const savedLanguage = (localStorage.getItem("locale") as Language) || "en";
    changeTheme(savedTheme);
    changeLanguage(savedLanguage);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  /**************** theme ******************/
  // Cambia el tema de la app
  function changeTheme(theme: Theme) {
    localStorage.setItem("theme", theme);
    setTheme(theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }
  /**************** theme ******************/
  /**************** i18n ******************/
  // Cambia el idioma de la app
  function changeLanguage(lang: Language) {
    localStorage.setItem("locale", lang);
    setLanguage(lang);
  }
  // Obtiene traduccion por clave
  function t(key: string, values?: Record<string, string | number>): string {
    const dictionary = translations[language];
    if (!dictionary) {
      console.warn(`Language "${language}" not found`);
      return key;
    }

    const interpolate = (text: string) =>
      text.replace(/\{([^{}]+)\}/g, (placeholder, variableName: string) => {
        const value = values?.[variableName];
        return value === undefined ? placeholder : String(value);
      });

    // Si no tiene puntos → acceso directo
    if (!key.includes(".")) {
      const value = dictionary[key];
      return typeof value === "string" ? interpolate(value) : key;
    }
    // Acceso profundo por puntos
    const value = key.split(".").reduce((acc, part) => acc?.[part], dictionary);
    return typeof value === "string" ? interpolate(value) : key;
  }
  /**************** i18n ******************/


  return (
    <AppContext.Provider
      value={{
        theme,
        changeTheme,
        mobileMenuOpen,
        setMobileMenuOpen,
        language,
        changeLanguage,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
