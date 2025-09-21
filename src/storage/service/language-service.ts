import { SQLiteDatabase } from "expo-sqlite";
import { Settings } from "../model/settings";
import { getSettingsForUser, saveSettings } from "../repository/settings-repository";
import { getActiveUser } from "../repository/user-repository";

export const languageService = {
    
    saveLanguageForUser: async (db: SQLiteDatabase, lang: string) => {
        const userId = (await getActiveUser())?.id;
        console.log("User ID: " + userId);
        const settings: Settings = {userId: userId!, language: lang}; 
        return (await saveSettings(db, settings)).success;
    },

    getSavedLanguage: async (db: SQLiteDatabase) => {
        const userId = (await getActiveUser())?.id;
        const settings = await getSettingsForUser(db, userId!);
        return settings.language;
    }

    
}