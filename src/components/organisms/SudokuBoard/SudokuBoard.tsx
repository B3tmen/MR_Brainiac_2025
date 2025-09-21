import SudokuCell from '@/components/molecules/SudokuCell/SudokuCell';
import { Board } from '@/types';
import React from 'react';
import { View } from 'react-native';
import { styles } from './index.styles';

interface Props {
  board: Board;
  initialBoard: Board;
  selectedCell: { row: number; col: number } | null;
  superCheckEnabled: boolean; 
  solution: Board; 
  onCellPress: (row: number, col: number) => void;
}

const SudokuBoard: React.FC<Props> = ({ board, initialBoard, selectedCell, solution, superCheckEnabled, onCellPress }) => (
  <View style={styles.board}>
    {board.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.row}>
        {row.map((cell, colIndex) => {
          const isInitial = initialBoard[rowIndex][colIndex] !== null;
            const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
            
            // Check if the cell is correct (only if Super Check is ON and not initial)
            let isCorrect = false;
            if (superCheckEnabled && !isInitial && cell !== null) {
              isCorrect = cell === solution[rowIndex][colIndex];
            }

            return (
              <SudokuCell
                key={colIndex}
                value={cell}
                isInitial={isInitial}
                isSelected={isSelected}
                onPress={() => onCellPress(rowIndex, colIndex)}
                isCorrect={isCorrect} // <-- Pass correctness state
                showHighlight={superCheckEnabled} // <-- Pass whether to highlight
              />
            );
        })}
      </View>
    ))}
  </View>
);

export default SudokuBoard;