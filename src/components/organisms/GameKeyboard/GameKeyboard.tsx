import LetterButton from '@/components/atoms/LetterButton/LetterButton';
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface Props {
  letters: string[];
  onLetterPress: (letter: string) => void;
  onBackspace: () => void;
}

function GameKeyboard({ letters, onLetterPress, onBackspace }: Props) {
  return (
    <View style={styles.container}>
      {letters.map((letter, index) => (
        <LetterButton
          key={index}
          letter={letter}
          onPress={() => onLetterPress(letter)}
        />
      ))}
      <LetterButton
        letter="⌫"
        variant="backspace"
        onPress={onBackspace}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});

export default GameKeyboard;