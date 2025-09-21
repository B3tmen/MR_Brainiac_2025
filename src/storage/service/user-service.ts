import { SQLiteDatabase } from "expo-sqlite";
import { AuthRequest, User } from "../model/user";
import { getUserByUsernameAndPassword, insertUser } from "../repository/user-repository";

export const userService = {
    
    loginUser: async (db: SQLiteDatabase, loginRequest: AuthRequest): Promise<User | null> => {
        console.log("DATABASE INSTANCE: ", db);
        const user = await getUserByUsernameAndPassword(db, loginRequest);
        console.log("Try login user: ", user);

        return user;
    },

    registerUser: async (db: SQLiteDatabase, registerRequest: AuthRequest): Promise<User> => {
        const user = await insertUser(db, registerRequest);
        await db.runAsync(`
            INSERT INTO user_settings (fk_user_id, language) VALUES (?, ?)
        `, [user.id, 'en']);

        return user;
    },
}