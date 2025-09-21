import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  letter: string;
  onPress: () => void;
  variant?: 'default' | 'backspace';
}

function LetterButton({letter, onPress, variant = 'default' }: Props) { 
  return (
    <TouchableOpacity
      style={[styles.button, variant === 'backspace' && styles.backspaceButton]}
      onPress={onPress}
    >
      <Text style={styles.text}>{letter}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3f51b5',
    borderRadius: 8,
    margin: 5,
    elevation: 2,
  },
  backspaceButton: {
    backgroundColor: '#f44336',
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default LetterButton;