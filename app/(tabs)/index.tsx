import HomeScreen from "@/components/screens/HomeScreen/HomeScreen";
import i18n from "@/i18n";

import { I18nextProvider, useTranslation } from "react-i18next";
import { Text, View } from "react-native";


export default function Index() {
  const { t } = useTranslation();

  return (
    <I18nextProvider i18n={i18n}>
      <HomeScreen />
    </I18nextProvider>
  );
}
