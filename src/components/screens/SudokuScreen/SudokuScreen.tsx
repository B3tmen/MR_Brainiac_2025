import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SudokuGame } from '@/types';
import { GameNames } from '@/types/enums';
import { checkSolution, generateSudoku } from '@/service/sudokuService';
import { GameResults } from '@/storage/model/gameResults';
import { getGameByName } from '@/storage/repository/game-repository';
import { insertGameResult } from '@/storage/repository/gameResults-repository';
import { getActiveUser } from '@/storage/repository/user-repository';
import SudokuTemplate from '@/components/templates/SudokuTemplate/SudokuTemplate';

const SudokuGameScreen: React.FC = () => {
  const db = useSQLiteContext();
  const { t } = useTranslation();
  const DEFAULT_DIFFICULTY = 'medium';
  const DEFAULT_MULTIPLER = 1.5;

  const [game, setGame] = useState<SudokuGame>({
    initialBoard: Array(9).fill(null).map(() => Array(9).fill(null)),
    currentBoard: Array(9).fill(null).map(() => Array(9).fill(null)),
    solution: Array(9).fill(null).map(() => Array(9).fill(null)),
    selectedCell: null,
    difficulty: DEFAULT_DIFFICULTY,
    multiplier: DEFAULT_MULTIPLER
  });

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = (difficulty: 'easy' | 'medium' | 'hard' = 'medium') => {
    const { puzzle, solution } = generateSudoku(difficulty);
    const multiplier = difficulty === 'easy' ? 1.0 : difficulty === 'medium' ? 1.5 : 2.0;
    setGame({
      initialBoard: puzzle,
      currentBoard: puzzle.map(row => [...row]),
      solution,
      selectedCell: null,
      difficulty,
      multiplier
    });
  };

  const handleCellPress = (row: number, col: number) => {
    if (game.initialBoard[row][col] !== null) return;
    setGame(prev => ({ ...prev, selectedCell: { row, col } }));
  };

  const handleNumberInput = (num: number) => {
    if (!game.selectedCell) return;
    const { row, col } = game.selectedCell;
    const newBoard = [...game.currentBoard];
    newBoard[row] = [...newBoard[row]];
    newBoard[row][col] = num;
    setGame(prev => ({ ...prev, currentBoard: newBoard }));
  };

  const checkGame = async (superCheckEnabled: boolean) => {
    const isCorrect = checkSolution(game.currentBoard, game.solution);
    if(isCorrect) {
      try{
        const gameFromRepo = await getGameByName(db, GameNames.SUDOKU);
        const user = await getActiveUser();
        const gameResult: GameResults = {
          user_id: user?.id!,
          game_id: gameFromRepo?.id!,
          score: !superCheckEnabled ? 500 * game.multiplier : 100 * game.multiplier
        }

        insertGameResult(db, gameResult);
        alert(t('games.sudokuWin'));
        startNewGame();
      } catch(err) {
        console.error(err);
      }
      
    }
    else{
      if(!superCheckEnabled)
        alert(t('games.sudokuErrorCheck'));
    }
  };

  return (
    <SudokuTemplate
      board={game.currentBoard}
      initialBoard={game.initialBoard}
      selectedCell={game.selectedCell}
      solution={game.solution}
      onCellPress={handleCellPress}
      onNumberInput={handleNumberInput}
      onNewGame={startNewGame}
      onCheck={checkGame}
    />
  );
};

export default SudokuGameScreen;