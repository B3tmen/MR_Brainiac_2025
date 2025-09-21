import React from 'react';
import { useTranslation } from 'react-i18next';
import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

interface Props {
  onCheckAnswer: () => void;
  onSkipWord: () => void;
  onShuffleLetters: () => void;
  shuffleDisabled?: boolean;
}

function GameControls({ onCheckAnswer, onSkipWord, onShuffleLetters, shuffleDisabled = false, }: Props) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Button mode="outlined" onPress={onCheckAnswer} style={styles.button}>
        {t('games.anagramCheck')}
      </Button>
      <Button mode="outlined" onPress={onSkipWord} style={styles.button}>
        {t('games.anagramSkip')}
      </Button>
      <Button 
        mode="outlined" 
        onPress={onShuffleLetters} 
        style={styles.button}
        disabled={shuffleDisabled}
        icon="shuffle"
      >
        Shuffle
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 8,
  },
});

export default GameControls;