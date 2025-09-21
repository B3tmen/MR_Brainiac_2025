import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { GameHeader } from '@/components/molecules/GameHeader/GameHeader';
import ScrambledWord from '@/components/molecules/ScrambledWord/ScrambledWord';
import UserInput from '@/components/molecules/UserInput/UserInput';
import GameControls from '@/components/organisms/GameControls/GameControls';
import GameKeyboard from '@/components/organisms/GameKeyboard/GameKeyboard';

interface Props {
  score: number;
  timeLeft: number;
  scrambledWord: string;
  userInput: string;
  onLetterPress: (letter: string) => void;
  onBackspace: () => void;
  onCheckAnswer: () => void;
  onSkipWord: () => void;
  onShuffleLetters: () => void;
  isShuffleDisabled?: boolean;
}

function AnagramTemplate({
  score,
  timeLeft,
  scrambledWord,
  userInput,
  onLetterPress,
  onBackspace,
  onCheckAnswer,
  onSkipWord,
  onShuffleLetters,
  isShuffleDisabled = false,
}: Props)  {
  const { t } = useTranslation();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="titleLarge" style={styles.title}>{t('games.anagramsGame')}</Text>
      
      <Card style={styles.card}>
        <Card.Content>
          <GameHeader score={score} timeLeft={timeLeft} />
          <ScrambledWord word={scrambledWord} />
          <UserInput input={userInput} />
          <GameControls 
            onCheckAnswer={onCheckAnswer}
            onSkipWord={onSkipWord}
            onShuffleLetters={onShuffleLetters}
            shuffleDisabled={isShuffleDisabled}
          />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <GameKeyboard
            letters={scrambledWord.split('')}
            onLetterPress={onLetterPress}
            onBackspace={onBackspace}
          />
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#3f51b5',
  },
  card: {
    marginBottom: 20,
    borderRadius: 12,
    elevation: 4,
  },
});

export default AnagramTemplate;