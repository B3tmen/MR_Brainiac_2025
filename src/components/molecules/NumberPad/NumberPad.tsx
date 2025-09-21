import React from 'react';
import { View } from 'react-native';
import { styles } from './index.styles';
import SudokuButton from '@/components/atoms/SudokuButton/SudokuButton';

interface Props {
  onPress: (num: number) => void;
}

const NumberPad: React.FC<Props> = ({ onPress }) => (
  <View style={styles.pad}>
    {[1,2,3,4,5,6,7,8,9].map(num => (
      <SudokuButton key={num} number={num} onPress={onPress} />
    ))}
  </View>
);

export default NumberPad;