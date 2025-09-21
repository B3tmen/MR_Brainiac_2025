import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface Props {
  word: string;
}

function ScrambledWord({ word }: Props) {
  return <Text style={styles.word}>{word}</Text>;
};

const styles = StyleSheet.create({
  word: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 4,
    marginVertical: 20,
    color: '#ff5722',
  },
});

export default ScrambledWord;