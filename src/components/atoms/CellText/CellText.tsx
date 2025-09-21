import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface Props {
  value: number | null;
  isInitial: boolean;
}

const CellText: React.FC<Props> = ({ value, isInitial }) => (
  <Text style={[styles.text, isInitial ? styles.initial : styles.user]}>
    {value || ''}
  </Text>
);

const styles = StyleSheet.create({
  text: { fontSize: 20 },
  initial: { fontWeight: 'bold', color: '#000' },
  user: { color: 'blue' },
});

export default CellText;