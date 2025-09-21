import { GameResults } from "@/storage/model/gameResults";
import { getGameByName } from "@/storage/repository/game-repository";
import { insertGameResult } from "@/storage/repository/gameResults-repository";
import { getActiveUser } from "@/storage/repository/user-repository";
import { GameNames } from "@/types/enums";
import { SQLiteDatabase } from "expo-sqlite";

const WORD_LIST = [
  'REACT', 'NATIVE', 'MOBILE', 'SCREEN', 'KEYBOARD', 'DEVICE', 
  'APPLICATION', 'SOFTWARE', 'PROGRAM', 'COMPUTER', 'INTERNET', 
  'NETWORK', 'DATABASE', 'SERVER', 'CLIENT', 'BROWSER', 'WINDOW', 
  'BUTTON', 'TEXT', 'IMAGE', 'VIDEO', 'AUDIO', 'MUSIC', 'SOUND', 
  'COLOR', 'STYLE', 'THEME', 'DESIGN', 'LAYOUT', 'FRAME', 'BORDER',
  'SHADOW', 'ANIMATION', 'TRANSITION', 'EFFECT', 'GESTURE', 'SCROLL',
  'LIST', 'GRID', 'CARD', 'MODAL', 'ALERT', 'NOTIFICATION', 'MESSAGE',
  'INPUT', 'FORM', 'VALIDATION', 'ERROR', 'SUCCESS', 'WARNING', 'INFO',
  'DEBUG', 'TEST', 'BUILD', 'DEPLOY', 'VERSION', 'UPDATE', 'RELEASE',
  'PLUGIN', 'PACKAGE', 'MODULE', 'COMPONENT', 'FUNCTION', 'VARIABLE',
  'CONSTANT', 'OBJECT', 'ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'NULL',
  'UNDEFINED', 'OPERATOR', 'EXPRESSION', 'STATEMENT', 'CONDITION', 'LOOP',
  'CALLBACK', 'PROMISE', 'ASYNC', 'AWAIT', 'FETCH', 'API', 'JSON', 'XML',
  'ROUTER', 'NAVIGATION', 'STACK', 'TAB', 'DRAWER', 'MENU', 'ICON', 
  'AVATAR', 'BADGE', 'TOOLBAR', 'HEADER', 'FOOTER', 'DIALOG', 'PANEL',
  'ACCORDION', 'SLIDER', 'SWITCH', 'CHECKBOX', 'RADIO', 'SELECT', 'OPTION',
  'DATE', 'TIME', 'CALENDAR', 'CLOCK', 'TIMER', 'STOPWATCH', 'PROGRESS',
  'SPINNER', 'LOADING', 'LAZY', 'MEMORY', 'PERFORMANCE', 'OPTIMIZE', 'CACHE',
  'STORAGE', 'DATABASE', 'LOCAL', 'SESSION', 'COOKIE', 'ENCRYPT', 'DECRYPT',
  'SECURITY', 'AUTH', 'LOGIN', 'LOGOUT', 'REGISTER', 'PROFILE', 'AVATAR',
  'SETTING', 'PREFERENCE', 'CONFIG', 'ENVIRONMENT', 'PLATFORM', 'DEVICE',
  'ORIENTATION', 'RESPONSIVE', 'ADAPTIVE', 'ACCESSIBILITY', 'INTERNATIONAL',
  'LANGUAGE', 'TRANSLATION', 'LOCALE', 'FORMAT', 'CURRENCY', 'TIMEZONE',
  'FILTER', 'SORT', 'SEARCH', 'QUERY', 'RESULT', 'PAGINATION', 'INFINITE',
  'VIRTUAL', 'LAZY', 'LOAD', 'UPLOAD', 'DOWNLOAD', 'EXPORT', 'IMPORT',
  'SHARE', 'PRINT', 'COPY', 'PASTE', 'CUT', 'UNDO', 'REDO', 'ZOOM', 
  'PINCH', 'SWIPE', 'TAP', 'DOUBLE', 'LONG', 'PRESS', 'DRAG', 'DROP',
  'HOVER', 'FOCUS', 'BLUR', 'KEY', 'ARROW', 'ENTER', 'ESCAPE', 'SPACE',
  'DELETE', 'BACKSPACE', 'TAB', 'SHIFT', 'CONTROL', 'ALT', 'META', 'COMMAND'
];


// Game state interface
export interface GameState {
  currentWord: string;
  scrambledWord: string;
  userInput: string;
  score: number;
  timeLeft: number;
  gameActive: boolean;
}

const TIME_LEFT: number = 60;

export const anagramsService = {

    // Function to scramble a word
    scrambleWord: (word: string): string => {
        const letters = word.split('');
        for (let i = letters.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [letters[i], letters[j]] = [letters[j], letters[i]];
        }
        return letters.join('');
    },

    // Get a new word from the list
    getRandomWord: (): string => {
        const randomIndex = Math.floor(Math.random() * WORD_LIST.length);
        return WORD_LIST[randomIndex];
    },

    // Shuffle the current scrambled word
    shuffleLetters: (currentState: GameState): GameState => ({
        ...currentState,
        scrambledWord: anagramsService.scrambleWord(currentState.scrambledWord)
    }),

    // Check if the current word is already correctly solved (to prevent cheating)
    isWordSolved: (userInput: string, currentWord: string): boolean => {
        return userInput.toUpperCase() === currentWord.toUpperCase();
    },

    // Initialize game state
    initializeGameState: (): GameState => ({
        currentWord: '',
        scrambledWord: '',
        userInput: '',
        score: 0,
        timeLeft: TIME_LEFT,
        gameActive: false
    }),

    // Check if user's answer is correct
    isAnswerCorrect: (userInput: string, currentWord: string): boolean => {
        return userInput.toUpperCase() === currentWord.toUpperCase();
    },

    // Start a new game
    startGame: (currentState: GameState): GameState => {
        const newWord = anagramsService.getRandomWord();
        return {
            ...currentState,
            gameActive: true,
            timeLeft: TIME_LEFT,
            currentWord: newWord,
            scrambledWord: anagramsService.scrambleWord(newWord),
            userInput: '',
            // no score reset here
            score: 0,
        };
    },

    // Get next word
    getNextWord: (currentState: GameState): GameState => {
        const newWord = anagramsService.getRandomWord();
        return {
            ...currentState,
            currentWord: newWord,
            scrambledWord: anagramsService.scrambleWord(newWord),
            userInput: ''
        };
    },

    // Update user input
    updateUserInput: (currentState: GameState, newInput: string): GameState => ({
        ...currentState,
        userInput: newInput
    }),

    // Add letter to user input
    addLetterToInput: (currentState: GameState, letter: string): GameState => ({
        ...currentState,
        userInput: currentState.userInput + letter
    }),

    // Remove last letter from user input
    removeLastLetter: (currentState: GameState): GameState => ({
        ...currentState,
        userInput: currentState.userInput.slice(0, -1)
    }),

    // Handle correct answer
    handleCorrectAnswer: (currentState: GameState): GameState => ({
        ...currentState,
        score: currentState.score + 10
    }),

    // Decrement timer
    decrementTime: (currentState: GameState): GameState => ({
        ...currentState,
        timeLeft: currentState.timeLeft - 1
    }),

    // End game
    endGame: (currentState: GameState): GameState => ({
        ...currentState,
        gameActive: false
    }),

    persistToDatabase: async (db: SQLiteDatabase, score: number) => {
        const game = await getGameByName(db, GameNames.ANAGRAMS);
        const user = await getActiveUser();
        const gameResult: GameResults = {
            user_id: user?.id!,
            game_id: game?.id!,
            score: score
        }
        insertGameResult(db, gameResult);
    }
}
