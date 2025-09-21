import React from 'react';
import { useTranslation } from 'react-i18next';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  onNewGame: (difficulty: 'easy' | 'medium' | 'hard') => void;
  onCheck: () => void;
}

const GameActions: React.FC<Props> = ({ onNewGame, onCheck }) => {
  const { t } = useTranslation();
  const difficulties = ['easy', 'medium', 'hard'];

  return (
    <View style={styles.actions}>
      {difficulties.map(level => (
        <TouchableOpacity key={level} style={styles.button} onPress={() => onNewGame(level as any)}>
          <Text>{level.charAt(0).toUpperCase() + level.slice(1)}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.button} onPress={onCheck}>
        <Text>{ t('games.sudokuCheck') }</Text>
      </TouchableOpacity>
    </View>
  )
};

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 },
  button: { padding: 10, backgroundColor: '#ddd', borderRadius: 5 },
});

export default GameActions;