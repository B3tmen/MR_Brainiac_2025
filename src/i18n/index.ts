import i18n from "i18next";
import { initReactI18next } from 'react-i18next';
import en from '@/assets/locales/en.json'
import sr from '@/assets/locales/sr.json'
import { languageService } from "@/storage/service/language-service";
import { getActiveUser } from "@/storage/repository/user-repository";

type Translations = typeof en;
type TxKeyPath = RecursiveKeyOf<Translations>;

const resources = {
    en: { translation: en },
    sr: { translation: sr }
}

const initI18n = async() => {
    i18n
        .use(initReactI18next)
        .init({
            compatibilityJSON: "v3",
            resources,
            lng: 'en', // default language
            fallbackLng: 'sr',
            interpolation: {
                escapeValue: false
            }
        });
}

initI18n();

languageService.getSavedLanguage().then(lang => {
  if (lang) {
    i18n.changeLanguage(lang);
  }
});

// via: https://stackoverflow.com/a/65333050
type RecursiveKeyOf<TObj extends object> = {
  [TKey in keyof TObj & (string | number)]: RecursiveKeyOfHandleValue<
    TObj[TKey],
    `${TKey}`
  >;
}[keyof TObj & (string | number)];

type RecursiveKeyOfInner<TObj extends object> = {
  [TKey in keyof TObj & (string | number)]: RecursiveKeyOfHandleValue<
    TObj[TKey],
    `['${TKey}']` | `.${TKey}`
  >;
}[keyof TObj & (string | number)];

type RecursiveKeyOfHandleValue<
  TValue,
  Text extends string
> = TValue extends any[]
  ? Text
  : TValue extends object
  ? Text | `${Text}${RecursiveKeyOfInner<TValue>}`
  : Text;

export default i18n;
export { TxKeyPath };
