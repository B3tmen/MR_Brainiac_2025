import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

interface Props {
  onStartGame: () => void;
}

function AnagramStartScreen({ onStartGame }: Props) {
  const { t } = useTranslation();

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.centerText}>{ t('games.anagramStartScreenTitle') }</Text>
        <Text style={styles.instructions}>
          { t('games.anagramStartScreenHelp') }
        </Text>
        <Button mode="contained" onPress={onStartGame} style={styles.button}>
          { t('games.startGame') }
        </Button>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    borderRadius: 12,
    elevation: 4,
  },
  centerText: {
    textAlign: 'center',
  },
  instructions: {
    textAlign: 'center',
    marginVertical: 16,
    lineHeight: 20,
    color: '#666',
  },
  button: {
    marginTop: 16,
  },
});

export default AnagramStartScreen;