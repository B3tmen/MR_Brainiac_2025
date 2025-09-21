import React from 'react';
import { View } from 'react-native';
import { SudokuButton } from '@/components/atoms/SudokuButton/SudokuButton';
import { styles } from './index.styles';
import { Text } from 'react-native-paper';

interface DifficultySelectorProps {
  currentDifficulty: 'easy' | 'medium' | 'hard';
  onDifficultyChange: (difficulty: 'easy' | 'medium' | 'hard') => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  currentDifficulty,
  onDifficultyChange,
}) => {
  return (
    <View style={styles.container}>
      <SudokuButton
        variant={currentDifficulty === 'easy' ? 'primary' : 'secondary'}
        size="small"
        onPress={() => onDifficultyChange('easy')}
        style={styles.button}
      >
        <Text>Easy</Text>
      </SudokuButton>
      <SudokuButton
        variant={currentDifficulty === 'medium' ? 'primary' : 'secondary'}
        size="small"
        onPress={() => onDifficultyChange('medium')}
        style={styles.button}
      >
        <Text>Easy</Text>
      </SudokuButton>
      <SudokuButton
        variant={currentDifficulty === 'hard' ? 'primary' : 'secondary'}
        size="small"
        onPress={() => onDifficultyChange('hard')}
        style={styles.button}
      >
        <Text>Easy</Text>
      </SudokuButton>
    </View>
  );
};