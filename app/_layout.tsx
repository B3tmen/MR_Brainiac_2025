import { LogBox } from "react-native";
import { DefaultTheme, PaperProvider } from 'react-native-paper';
import App from "./App";
import StorageProvider from "@/storage/StorageProvider";
import { AuthProvider, useAuthContext } from "@/context/AuthContext";
import { useTranslation } from "react-i18next";
import { Slot, Stack } from "expo-router";

LogBox.ignoreAllLogs(true);

const customTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#273c75',     // Change primary color
    accent: '#03dac4',      // Change accent color
    secondaryContainer: '#ced6e0'
  },
};

export default function RootLayout() {
  return (
    <PaperProvider theme={customTheme}>
      <StorageProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </StorageProvider>
    </PaperProvider>
  );
}
