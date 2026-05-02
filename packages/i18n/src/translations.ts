import type { Locale, TranslationKey } from "./types";

export const translations: Record<Locale, Record<TranslationKey, string>> = {
  en: {
    welcome: "Welcome",
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
  },
  hi: {
    welcome: "स्वागत है",
    login: "लॉगिन",
    signup: "साइन अप",
    logout: "लॉगआउट",
  },
};
