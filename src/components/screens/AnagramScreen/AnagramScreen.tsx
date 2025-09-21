import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import AnagramTemplate from '@/components/templates/AnagramTemplate/AnagramTemplate';
import { anagramsService, GameState } from '@/service/anagramsService';
import AnagramStartScreen from '../AnagramStartScreen/AnagramStartScreen';
import { useTranslation } from 'react-i18next';

function AnagramScreen() {
  const { t } = useTranslation();
  const db = useSQLiteContext();
  const [gameState, setGameState] = useState<GameState>(anagramsService.initializeGameState());
  const [shuffleCount, setShuffleCount] = useState(0);
  const MAX_SHUFFLES = 3;

  // Start a new game
  const handleStartGame = () => {
    setGameState(prevState => anagramsService.startGame(prevState));
  };

  // Handle letter button press
  const handleLetterPress = (letter: string) => {
    setGameState(prevState => anagramsService.addLetterToInput(prevState, letter));
  };

  // Handle backspace
  const handleBackspace = () => {
    setGameState(prevState => anagramsService.removeLastLetter(prevState));
  };

  // Shuffle the letters
  const handleShuffleLetters = () => {
    if (shuffleCount < MAX_SHUFFLES) {
      setGameState(anagramsService.shuffleLetters(gameState));
      setShuffleCount(shuffleCount + 1);
    }
  };

  // Check if shuffle should be disabled
  const isShuffleDisabled = shuffleCount >= MAX_SHUFFLES || anagramsService.isWordSolved(gameState.userInput, gameState.currentWord);

  // Check user's answer
  const handleCheckAnswer = () => {
    if (anagramsService.isAnswerCorrect(gameState.userInput, gameState.currentWord)) {
      setGameState(prevState => anagramsService.handleCorrectAnswer(prevState));
      Alert.alert(t('games.anagramCorrectWordTitle'), t('games.anagramCorrectWordBody'), [
        { text: 'Next', onPress: () => setGameState(prevState => anagramsService.getNextWord(prevState)) }
      ]);
    } else {
      Alert.alert(t('games.incorrect'), t('games.tryAgain'));
    }
  };

  // Get next word
  const handleNextWord = () => {
    setGameState(anagramsService.getNextWord(gameState));
  };

  // Timer effect
  useEffect(() => {
    if (gameState.gameActive && gameState.timeLeft > 0) {
      const timer = setTimeout(() => {
        setGameState(anagramsService.decrementTime(gameState));
      }, 1000);

      return () => clearTimeout(timer);
    } 
    else if (gameState.timeLeft === 0 && gameState.gameActive) {
      setGameState(anagramsService.endGame(gameState));
      setShuffleCount(0);
      Alert.alert(t('games.gameOver'), `${t('games.anagramFinalScoreIs')} ${gameState.score}`);
      anagramsService.persistToDatabase(db, gameState.score);
    }
  }, [gameState]);

  return (
    <>
      {!gameState.gameActive ? (
        <AnagramStartScreen onStartGame={handleStartGame} />
      ) : (
        <AnagramTemplate
          score={gameState.score}
          timeLeft={gameState.timeLeft}
          scrambledWord={gameState.scrambledWord}
          userInput={gameState.userInput}
          onLetterPress={handleLetterPress}
          onBackspace={handleBackspace}
          onCheckAnswer={handleCheckAnswer}
          onSkipWord={handleNextWord}
          onShuffleLetters={handleShuffleLetters}
          isShuffleDisabled={isShuffleDisabled}
        />
      )}
    </>
  );
};

export default AnagramScreen;