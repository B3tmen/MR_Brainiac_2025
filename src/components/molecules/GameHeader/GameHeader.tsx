import ScoreDisplay from '@/components/atoms/ScoreDisplay/ScoreDisplay';
import TimeDisplay from '@/components/atoms/TimeDisplay/TimeDisplay';
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface GameHeaderProps {
  score: number;
  timeLeft: number;
}

export const GameHeader: React.FC<GameHeaderProps> = ({ score, timeLeft }) => {
  return (
    <View style={styles.container}>
      <ScoreDisplay score={score} />
      <TimeDisplay timeLeft={timeLeft} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
});