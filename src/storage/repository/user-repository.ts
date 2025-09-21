import { SQLiteDatabase } from "expo-sqlite";
import { AuthRequest, User } from "../model/user";
import { secureStoreService } from '../service/secureStore-service';


export const ACTIVE_USER_STORE_KEY = "activeUser";
// ------------------------------------------------------------------------------------------

const getCurrentTime = () => {
    return new Date().toISOString();
}

export async function generateUserMockupData(db: SQLiteDatabase){
    await db.execAsync(`
        INSERT INTO user (username, password) VALUES ('username1', 'password1');
        INSERT INTO user (username, password) VALUES ('username2', 'password2');
        INSERT INTO user (username, password) VALUES ('username3', 'password3'); 
        INSERT INTO user (username, password) VALUES ('username4', 'password4'); 
        INSERT INTO user (username, password) VALUES ('username5', 'password5'); 
    `);
    await db.execAsync(`
        INSERT OR IGNORE INTO user_settings (fk_user_id, language) VALUES (1, 'en');
        INSERT OR IGNORE INTO user_settings (fk_user_id, language) VALUES (2, 'en');
        INSERT OR IGNORE INTO user_settings (fk_user_id, language) VALUES (3, 'en'); 
        INSERT OR IGNORE INTO user_settings (fk_user_id, language) VALUES (4, 'en'); 
        INSERT OR IGNORE INTO user_settings (fk_user_id, language) VALUES (5, 'en'); 
    `);
}

export async function getAllUsers(db: SQLiteDatabase): Promise<User[]>{
    const result = await db.getAllAsync<User>("SELECT * FROM user");
    return result;
}

export async function getUserById(db: SQLiteDatabase, id: number): Promise<User | null> {
    const result = await db.getFirstAsync<User>(
        `SELECT * FROM user WHERE id = ?`,
        [id]
    );
    return result;
}

export async function getUserByUsernameAndPassword(db: SQLiteDatabase, loginRequest: AuthRequest): Promise<User | null> {
    console.log("WRONGT RESULT 1, DB: ", db);
    try {
        const result = await db.getFirstAsync<User | null>(
            `SELECT * FROM user WHERE username = ? AND password = ?`,
            [loginRequest.username, loginRequest.password]
        );
        console.log("WRONGT RESULT 2");
        return result ?? null;
    } catch (e) {
        console.error("Error in getUserByUsernameAndPassword:", e);
        return null;
    }

}

export async function insertUser(db: SQLiteDatabase, user: AuthRequest): Promise<User> {
    const result = await db.runAsync(
        "INSERT INTO user (username, password) VALUES (?, ?)", user.username, user.password
    );

    const insertedId = result.lastInsertRowId;
    if(result.changes === 1) {
        return { id: insertedId, username: user.username, password: user.password, createdAt: getCurrentTime() }
    }

    throw new Error(`Unable to insert user with username '${user.username}'`);
}

// ------------------------------------------------------------------------------------------
export async function saveActiveUser(user: User) {
    try {
        const activeUserJson = JSON.stringify(user);
        await secureStoreService.setItemAsync(ACTIVE_USER_STORE_KEY, activeUserJson);
        console.log('Active user saved successfully! ' + user.username);
    } catch (error) {
        console.error('Failed to save active user:', error);
    }
}

export async function getActiveUser() {
    try {
        const activeUserJson = await secureStoreService.getItemAsync(ACTIVE_USER_STORE_KEY);
        if (activeUserJson) {
            return JSON.parse(activeUserJson) as User;
        }
    } catch (error) {
        console.error('Failed to fetch token:', error);
    }
    return null;
}

// ------------------------------------------------------------------------------------------

