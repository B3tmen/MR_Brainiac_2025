import { SQLiteDatabase } from "expo-sqlite";
import { Game } from "../model/game";
import { GameNames } from "@/types/enums";


export async function generateGameMockupData(db: SQLiteDatabase){
    const memoryMatch = GameNames.MEMORY_MATCH, anagrams = GameNames.ANAGRAMS, sudoku = GameNames.SUDOKU;

    await db.execAsync(`
        INSERT INTO game (name, description, youtube_url, scoring_info) 
        VALUES ('${memoryMatch}', 'Find and collect pairs of matching cards by remembering their positions. Cards are laid face down, and players flip two at a time. If they match, the pair is kept; if not, cards are flipped back. The player with the most pairs wins.', 'https://www.youtube.com/watch?v=oFfYmrGeTPs&ab_channel=TripleSGames', '+1 point per matched pair. +2 points for consecutive matches (streaks). -0.5 points per missed flip.');
        INSERT INTO game (name, description, youtube_url, scoring_info) 
        VALUES ('${anagrams}', 'You&apos;ll get scrambled words with its letters. Try to unscramble them as fast as you can before time runs out! You have 60s!', 'https://www.youtube.com/watch?v=xrom8e-E9y8&ab_channel=Ezlesson', 'Correct word +10 points. Incorrect words -2 points.');
        INSERT INTO game (name, description, youtube_url, scoring_info) 
        VALUES ('${sudoku}', 'Assemble interlocking pieces to form a complete picture. Players fit irregularly shaped pieces together based on colors, patterns, or edges.', 'https://www.youtube.com/watch?v=oRlCNXdcMc0&ab_channel=KarenPuzzles', '+1 point per 10 pieces placed correctly (for partial completion). +5 bonus for placing the last piece.'); 
    `);
}

export async function getAllGames(db: SQLiteDatabase): Promise<Game[]>{
    const result = await db.getAllAsync<Game>("SELECT * FROM game");
    return result;
}

export async function getGameByName(db: SQLiteDatabase, gameName: string): Promise<Game | null> {
    const result = await db.getFirstAsync<Game>('SELECT * FROM game g WHERE g.name = ?', [gameName]);
    return result;
}

// export async function insertUser(db: SQLiteDatabase, game: Game): Promise<Game> {
//     const result = await db.runAsync(
//         "INSERT INTO user (name, description, youtube_url, scoring_info)\n" + 
//         "VALUES (?)", [game.name, game.description, game.youtubeUrl, game.scoringInfo]
//     );

//     const insertedId = result.lastInsertRowId;
//     if(result.changes === 1) {
//         return { id: insertedId, username: user.username, createdAt: getCurrentTime() }
//     }

//     throw new Error(`Unable to insert game with name '${game.name}'`);
// }