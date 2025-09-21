import { SQLiteDatabase } from "expo-sqlite";
import { GameResults } from "../model/gameResults";

export async function generateGameResultsMockupData(db: SQLiteDatabase){
    await db.execAsync(`
        INSERT INTO game_results (user_id, game_id, score) VALUES (1, 1, 100);
        INSERT INTO game_results (user_id, game_id, score) VALUES (2, 1, 75);
        INSERT INTO game_results (user_id, game_id, score) VALUES (3, 1, 50);
        INSERT INTO game_results (user_id, game_id, score) VALUES (4, 1, 36);
        INSERT INTO game_results (user_id, game_id, score) VALUES (5, 1, 44);
    `);
}

export async function getAllGameResults(db: SQLiteDatabase): Promise<GameResults[]>{
    const result = await db.getAllAsync<GameResults>("SELECT * FROM game_results");
    return result;
}

export async function getAllResultsByGame(db: SQLiteDatabase, gameId: number): Promise<GameResults[]> {
    return await db.getAllAsync<GameResults>(
        `SELECT * FROM game_results 
        WHERE game_id = ? 
        ORDER BY score DESC`,
        [gameId]
    );
}

export async function insertGameResult(db: SQLiteDatabase, gameResult: GameResults): Promise<GameResults> {
    // First, check if a result already exists
    
    const existing = await db.getFirstAsync<{ id: number, score: number }>(
        `SELECT id, score FROM game_results WHERE user_id = ? AND game_id = ?`,
        [gameResult.user_id, gameResult.game_id]
    );

    if (existing) {
        // Update the existing score by adding to it
        const newScore = existing.score + gameResult.score;

        const updateResult = await db.runAsync(
            `UPDATE game_results SET score = ? WHERE id = ?`,
            [newScore, existing.id]
        );

        if (updateResult.changes === 1) {
            console.log(`Updated score (${newScore}) for user_id ${gameResult.user_id} of game_id ${gameResult.game_id}`);
            return {
                id: existing.id,
                user_id: gameResult.user_id,
                game_id: gameResult.game_id,
                score: newScore
            };
        }
        

        throw new Error(`Failed to update existing score for user ${gameResult.user_id} and game ${gameResult.game_id}`);
    } else {
        // Insert new score
        const insertResult = await db.runAsync(
            `INSERT INTO game_results (user_id, game_id, score) VALUES (?, ?, ?)`,
            [gameResult.user_id, gameResult.game_id, gameResult.score]
        );

        const insertedId = insertResult.lastInsertRowId;
        if (insertResult.changes === 1) {
            console.log(`Inserted score (${gameResult.score}) for user_id ${gameResult.user_id} of game_id ${gameResult.game_id}`);
            return {
                id: insertedId,
                user_id: gameResult.user_id,
                game_id: gameResult.game_id,
                score: gameResult.score
            };
        }
        

        throw new Error(`Unable to insert score '${gameResult.score}' for player ID: ${gameResult.user_id} for game ID: ${gameResult.game_id}`);
    }
}