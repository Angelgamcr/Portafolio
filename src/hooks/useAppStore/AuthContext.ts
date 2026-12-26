import { Language, Theme } from "@/types/types";
import { createContext } from "react";

type AppContextType = {
  t: (key: string, values?: Record<string, string | number>) => string;
  theme: Theme;
  changeTheme: (theme: Theme) => void;
  language: Language;
  changeLanguage: (lang: Language) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (isMobile: boolean) => void;
};

// Context: Es usado para poder enviar las variables a los componentes hijos
export const AppContext = createContext<AppContextType | undefined>(undefined);
