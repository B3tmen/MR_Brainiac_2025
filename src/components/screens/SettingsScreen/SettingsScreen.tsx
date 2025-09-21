import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SafeAreaView, View } from "react-native";
import { RadioButton, Text } from "react-native-paper";
import { ButtonPrimary } from "@/components/atoms/ButtonPrimary/ButtonPrimary";
import { useAuthContext } from "@/context/AuthContext";
import i18n from "@/i18n";
import { languageService } from "@/storage/service/language-service";

const SettingsScreen = () => {
    const db = useSQLiteContext();
    const { t } = useTranslation();
    const [selectedLanguage, setSelectedLanguage] = useState('en'); // Renamed for clarity
    const { logout } = useAuthContext();

    useEffect(() => {
        const loadCurrentLanguage = async () => {
            const currentLang = await languageService.getSavedLanguage(db);
            if (currentLang) {
                setSelectedLanguage(currentLang);
            }
        };
        loadCurrentLanguage();
    }, []);

    const changeLanguage = async (value: string) => {
        const success = await languageService.saveLanguageForUser(db, value);
        if(success) {
            setSelectedLanguage(value);
            i18n.changeLanguage(value); //i18n.language === 'en' ? 'sr' : 'en'
        }
    }

    const onLogout = async () => {
        await logout();
        router.replace('/(auth)/login');
    }

    return(
        <SafeAreaView style={{ padding: 8 }}>
            <Text variant="titleMedium">{ t('settings.languageSelection') }</Text>
            <RadioButton.Group onValueChange={newValue => changeLanguage(newValue)} value={selectedLanguage}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <RadioButton value="en"  />
                    <Text>{ t('settings.english') }</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <RadioButton value="sr"  />
                    <Text>{ t('settings.serbian') }</Text>
                </View>
            </RadioButton.Group>

            <View>
                <ButtonPrimary title={t('settings.logout')} onPress={onLogout} />
            </View>
        </SafeAreaView>
    );
}

export default SettingsScreen;