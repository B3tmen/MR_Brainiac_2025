import * as SQLite from 'expo-sqlite';
import * as DDL_QUERIES from './queries/ddlQueries';
import { generateGameMockupData } from './repository/game-repository';
import { generateGameResultsMockupData } from './repository/gameResults-repository';
import { generateUserMockupData, saveActiveUser } from './repository/user-repository';

export const DB_NAME = "brainiac.db";
export const DB_VERSION = 1;

export const migrateDbIfNeeded = async (db: SQLite.SQLiteDatabase) => {
    let dbResult = await db.getFirstAsync<{ user_version: number; }>("PRAGMA user_version");
    if (!dbResult) return;

    let currentDbVersion = dbResult.user_version;

    if (currentDbVersion >= DB_VERSION) {
        // Comment this part out, it was for testing purposes
        await clearDatabase(db);
        await createDatabase(db);
        await createMockupData(db);
        console.log("No migration needed. Current DB version: ", currentDbVersion);
        return;
    }

    if (currentDbVersion === 0) {
        await createDatabase(db);
        
        await createMockupData(db);

        console.log("Applied initial database migration. Current DB version: ", currentDbVersion);
        currentDbVersion = 1;
    }
    else{
        console.log("Current DB version: ", currentDbVersion);
    }

    await db.execAsync(`PRAGMA user_version = ${DB_VERSION}`);
}

const createDatabase = async (db: SQLite.SQLiteDatabase) => {
    await createUserTable(db);
    await createUserSettingsTable(db);
    await createGameTable(db);
    await createGameResultsTable(db);
}

const createMockupData = async (db: SQLite.SQLiteDatabase) => {
    await generateUserMockupData(db);
    await generateGameMockupData(db);
    await generateGameResultsMockupData(db);
    await saveActiveUser({ id: 2, username: 'username2', password: 'password2', createdAt: new Date().toISOString() });
    console.log("Generated mockup data");
}

const createUserTable = async (db: SQLite.SQLiteDatabase) => {
    await db.execAsync(DDL_QUERIES.CREATE_TABLE_USER_QUERY);
    await db.execAsync(DDL_QUERIES.CREATE_INDEX_USERNAME_USER_TABLE_QUERY);
}

const createUserSettingsTable = async (db: SQLite.SQLiteDatabase) => {
    await db.execAsync(DDL_QUERIES.CREATE_TABLE_USER_SETTINGS_QUERY);
}

const createGameTable = async (db: SQLite.SQLiteDatabase) => {
    await db.execAsync(DDL_QUERIES.CREATE_TABLE_GAME_QUERY);
    await db.execAsync(DDL_QUERIES.CREATE_INDEX_NAME_GAME_TABLE_QUERY);
}

const createGameResultsTable = async (db: SQLite.SQLiteDatabase) => {
    await db.execAsync(DDL_QUERIES.CREATE_TABLE_GAME_RESULTS_QUERY);
    await db.execAsync(DDL_QUERIES.CREATE_INDEX_SCORE_GAME_RESULTS_TABLE_QUERY);
}

const clearDatabase = async (db: SQLite.SQLiteDatabase) => {
    await db.execAsync(DDL_QUERIES.DELETE_DATABASE_QUERY);
    // await db.execAsync("DELETE FROM user");
    // await db.execAsync("DROP INDEX IF EXISTS idx_user_username;");
    // await db.execAsync("DELETE FROM game");
    // await db.execAsync("DROP INDEX IF EXISTS idx_game_name;"); 
    // await db.execAsync("DELETE FROM game_results");
    // await db.execAsync("DROP INDEX IF EXISTS idx_game_results_score;");
}


