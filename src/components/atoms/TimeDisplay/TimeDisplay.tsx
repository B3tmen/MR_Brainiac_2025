import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';

interface Props {
  timeLeft: number;
}

function TimeDisplay({ timeLeft }: Props) {
  const { t } = useTranslation();

  return <Text style={styles.time}>{t('games.time')}: {timeLeft}s</Text>;
};

const styles = StyleSheet.create({
  time: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f44336',
  },
});

export default TimeDisplay;