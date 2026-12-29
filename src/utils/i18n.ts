import i18next from "i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

i18next
  .use(Backend) // грузит JSON из public/locales/
  .use(LanguageDetector) // запоминает и определяет язык
  .use(initReactI18next) // связывает с React
  .init({
    fallbackLng: "en", // язык по умолчанию, если перевод не найден
    supportedLngs: ["en", "ru", "tg", "zh-CN", "ar"], // список доступных языков
    defaultNS: "translation",
    ns: [
      "translation",
      "home",
      "about",
      "cart",
      "login",
      "register",
      "checkout",
      "notFoundPage",
      "productDetails",
      "products",
      "ui",
    ],
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },
    detection: {
      order: ["localStorage", "navigator"], // сначала ищет в localStorage, потом язык браузера
      caches: ["localStorage"], // сам сохраняет выбор в localStorage
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18next;
