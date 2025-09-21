// enums
export const GameNames = {
    MEMORY_MATCH: "Memory Match",
    ANAGRAMS: "Anagrams",
    SUDOKU: "Sudoku",
} as const;
type GameNames = typeof GameNames[keyof typeof GameNames];