import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper'
import { styles } from './index.styles';

interface Props {
  number: number;
  onPress: (num: number) => void;
}

const SudokuButton: React.FC<Props> = ({ number, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={() => onPress(number)}>
    <Text style={styles.text}>{number}</Text>
  </TouchableOpacity>
);

export default SudokuButton;