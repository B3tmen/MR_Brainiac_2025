import { AuthProvider, useAuthContext } from "@/context/AuthContext";
import StorageProvider from "@/storage/StorageProvider";
import { Slot, Stack } from "expo-router";
import { useTranslation } from "react-i18next";
import { DefaultTheme, PaperProvider, Text } from "react-native-paper";

export default function App() {
    const { t } = useTranslation();

    return(
        <Stack>
            {/* Not logged in → show auth flow */}
            <Stack.Screen
                name="(auth)"
                options={{
                    headerShown: false,
                }}
            />

            {/* Authenticated users go to (tabs) */}
            <Stack.Screen
                name="(tabs)"
                options={{
                    headerShown: false,
                }}
            />

            {/* Games remain accessible once logged in */}
            <Stack.Screen
                name="memoryMatch"
                options={{ title: t("games.memoryMatch") }}
            />
            <Stack.Screen
                name="anagrams"
                options={{ title: t("games.anagram") }}
            />
            <Stack.Screen
                name="sudoku"
                options={{ title: t("games.sudoku") }}
            />
            <Stack.Screen name="+not-found" options={{}} />
        </Stack>
    );


    
}