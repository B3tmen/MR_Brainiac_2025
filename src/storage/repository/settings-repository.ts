import { Settings } from "../model/settings";
import { SQLiteDatabase } from "expo-sqlite";


export async function getSettingsForUser(db: SQLiteDatabase, userId: number): Promise<Settings> {

    const result = await db.getFirstAsync<Settings>(
        `SELECT * FROM user_settings WHERE fk_user_id = ?`,
        [userId]
    );

    return result!;
}

export async function saveSettings(db: SQLiteDatabase, settingsRequest: Settings) {

    try {
        const query = `
            INSERT INTO user_settings (fk_user_id, language)
            VALUES (?, ?)
            ON CONFLICT(fk_user_id) 
            DO UPDATE SET 
                language = excluded.language
        `;
        
        await db.runAsync(query, [settingsRequest.userId, settingsRequest.language]);
        console.log(`Saved settings for user ${settingsRequest.userId}: language=${settingsRequest.language}`);
        return { success: true };
    } catch (error) {
        console.error('Error saving settings:', error);
        throw error;
    }
}