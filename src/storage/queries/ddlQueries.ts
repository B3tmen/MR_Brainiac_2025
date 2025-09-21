export const CREATE_TABLE_USER_QUERY = `
    CREATE TABLE IF NOT EXISTS user (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );
`;
export const CREATE_INDEX_USERNAME_USER_TABLE_QUERY = `
    CREATE INDEX idx_user_username ON user(username);
`;

export const CREATE_TABLE_USER_SETTINGS_QUERY = `
    CREATE TABLE IF NOT EXISTS user_settings (
        fk_user_id INTEGER NOT NULL,
        language TEXT NOT NULL,
        PRIMARY KEY (fk_user_id),
        FOREIGN KEY (fk_user_id) REFERENCES user(id)
    );
`;

export const CREATE_TABLE_GAME_QUERY = `
    CREATE TABLE IF NOT EXISTS game (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        youtube_url TEXT,
        scoring_info TEXT NOT NULL,
        created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );
`;
export const CREATE_INDEX_NAME_GAME_TABLE_QUERY = `
    CREATE INDEX idx_game_name ON game(name);
`;

export const CREATE_TABLE_GAME_RESULTS_QUERY = `
    CREATE TABLE IF NOT EXISTS game_results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        game_id INTEGER NOT NULL,
        score INTEGER NOT NULL,
        FOREIGN KEY(user_id) REFERENCES user(id),
        FOREIGN KEY(game_id) REFERENCES game(id)
    );
`;
export const CREATE_INDEX_SCORE_GAME_RESULTS_TABLE_QUERY = `
    CREATE INDEX idx_game_results_score ON game_results(score);
`;

export const DELETE_DATABASE_QUERY = `
    PRAGMA foreign_keys = OFF;

    DROP TABLE IF EXISTS game_results;
    DROP TABLE IF EXISTS game;
    DROP TABLE IF EXISTS user;
    DROP TABLE IF EXISTS user_settings;

    PRAGMA foreign_keys = ON;
`;
