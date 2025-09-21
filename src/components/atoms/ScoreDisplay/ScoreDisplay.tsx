import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, StyleSheet } from 'react-native';

interface Props {
  score: number;
}

function ScoreDisplay({ score }: Props) {
  const { t } = useTranslation();


  return <Text style={styles.score}>{t('games.score')}: {score}</Text>;
};

const styles = StyleSheet.create({
  score: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4caf50',
  },
});

export default ScoreDisplay;