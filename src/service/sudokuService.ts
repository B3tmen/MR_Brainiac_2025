// sudokuUtils.ts
import { Board } from '@/types';

// Helper function to check if a number can be placed in a cell
const isValid = (board: Board, row: number, col: number, num: number): boolean => {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (board[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (board[x][col] === num) return false;
  }

  // Check 3x3 box
  const boxStartRow = row - (row % 3);
  const boxStartCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[boxStartRow + i][boxStartCol + j] === num) return false;
    }
  }

  return true;
};

// Solve the Sudoku puzzle (backtracking algorithm)
export const solveSudoku = (board: Board): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) {
              return true;
            }
            board[row][col] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
};

// Generate a new Sudoku puzzle
export const generateSudoku = (difficulty: 'easy' | 'medium' | 'hard' = 'medium'): { puzzle: Board; solution: Board } => {
  // Create empty board
  const board: Board = Array(9).fill(null).map(() => Array(9).fill(null));
  
  // Fill diagonal 3x3 boxes (they are independent of each other)
  for (let box = 0; box < 9; box += 3) {
    fillDiagonalBox(board, box, box);
  }
  
  // Solve the complete board to get the solution
  solveSudoku(board);
  const solution = board.map(row => [...row]);
  
  // Create a puzzle by removing numbers based on difficulty
  const puzzle = removeNumbers(board, difficulty);
  
  return { puzzle, solution };
};

// Fill a 3x3 diagonal box with random numbers
const fillDiagonalBox = (board: Board, row: number, col: number): void => {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  shuffleArray(nums);
  
  let index = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      board[row + i][col + j] = nums[index++];
    }
  }
};

// Remove numbers from the solved board to create a puzzle
const removeNumbers = (board: Board, difficulty: 'easy' | 'medium' | 'hard'): Board => {
  const cellsToRemove = {
    easy: 1,   // 40, Leave 41 cells filled
    medium: 50, // 50, Leave 31 cells filled
    hard: 60    // 60, Leave 21 cells filled
  };
  
  const puzzle = board.map(row => [...row]);
  let removed = 0;
  const targetRemoved = cellsToRemove[difficulty];
  
  while (removed < targetRemoved) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);
    
    if (puzzle[row][col] !== null) {
      puzzle[row][col] = null;
      removed++;
    }
  }
  
  return puzzle;
};

// Check if the current solution is correct
export const checkSolution = (currentBoard: Board, solution: Board): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (currentBoard[row][col] !== solution[row][col]) {
        return false;
      }
    }
  }
  return true;
};

// Helper function to shuffle an array
const shuffleArray = (array: any[]): void => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
};