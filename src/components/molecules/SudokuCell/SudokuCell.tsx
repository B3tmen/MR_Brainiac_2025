import CellText from '@/components/atoms/CellText/CellText';
import React from 'react';
import { Dimensions, TouchableOpacity } from 'react-native';
import { styles } from './index.styles';

const cellSize = Dimensions.get('window').width / 9 - 2;

interface Props {
  value: number | null;
  isInitial: boolean;
  isSelected: boolean;
  onPress: () => void;
  rowIndex: number;
  colIndex: number;
  isCorrect?: boolean;
}

const SudokuCell: React.FC<Props> = ({
  value, isInitial, isSelected, onPress, rowIndex, colIndex, isCorrect
}) => {
  let backgroundColor = 'transparent';
  if(isSelected) {
    backgroundColor = 'lightblue';
  }
  else if (isCorrect !== undefined && !isInitial && value !== null) {
    backgroundColor = isCorrect ? 'lightgreen' : 'lightcoral';
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.cell,
        { width: cellSize, height: cellSize, backgroundColor }, // Dynamic background
        rowIndex % 3 === 2 && rowIndex !== 8 && styles.bottomBorder,
        colIndex % 3 === 2 && colIndex !== 8 && styles.rightBorder,
        isSelected && styles.selectedCell,
        isInitial && styles.initialCell, // Gray background for prefilled cells
      ]}
      disabled={isInitial}
    >
      <CellText value={value} isInitial={isInitial} />
    </TouchableOpacity>
  );
   

};

export default SudokuCell;