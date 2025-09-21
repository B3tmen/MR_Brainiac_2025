import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Switch, Text } from 'react-native-paper';
import { Board } from '@/types';
import NumberPad from '@/components/molecules/NumberPad/NumberPad';
import GameActions from '@/components/organisms/GameActions/GameActions';
import CustomModal from '@/components/organisms/Modal/Modal';
import SudokuBoard from '@/components/organisms/SudokuBoard/SudokuBoard';
import { styles } from './index.styles';


interface Props {
  board: Board;
  initialBoard: Board;
  selectedCell: { row: number; col: number } | null;
  solution: Board;
  onCellPress: (row: number, col: number) => void;
  onNumberInput: (num: number) => void;
  onNewGame: (difficulty: 'easy' | 'medium' | 'hard') => void;
  onCheck: (superCheckEnabled: boolean) => void;
}

const SudokuTemplate: React.FC<Props> = ({ board, initialBoard, selectedCell, solution, onCellPress, onNumberInput, onNewGame, onCheck }) => {
  const { t } = useTranslation();
  const [isSwitchOn, setIsSwitchOn] = React.useState(false);
  const [checkModalVisible, setCheckModalVisible] = React.useState(false);

  const onToggleSwitch = () => {
  if (isSwitchOn) {
    // When turning OFF, just turn it off without showing modal
    setIsSwitchOn(false);
  } else {
    // When turning ON, show the confirmation modal
    setCheckModalVisible(true);
  }
};

  const toggleSuperCheck = (value: boolean) => {
    setIsSwitchOn(value);
    setCheckModalVisible(false);
  }

  const renderModalChildren = () => {
    const text = t('games.sudokuSuperCheckQuestion');
      
      return (
        <CustomModal visible={checkModalVisible} onHide={() => setCheckModalVisible(false)}>
          <View>
            <Text>{text}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Button mode="text" compact onPress={() => toggleSuperCheck(false)}>
                {t('games.no')}
              </Button>
              <Button mode="text" compact onPress={() => toggleSuperCheck(true)}>
                {t('games.yes')}
              </Button>
            </View>
          </View> 
        </CustomModal>
      );   
  }

  return(
    <View style={styles.container}>
      <Text style={styles.title}>Sudoku</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end' }}>
        <Text>{t('games.sudokuSuperCheck')}</Text>
        <Switch value={isSwitchOn} onValueChange={onToggleSwitch} />
      </View>
      
      <View style={styles.boardContainer}>
        <SudokuBoard 
          board={board}
          initialBoard={initialBoard}
          selectedCell={selectedCell}
          solution={solution}
          superCheckEnabled={isSwitchOn}
          onCellPress={onCellPress}
        />
      </View>
      <NumberPad onPress={onNumberInput} />
      <GameActions onNewGame={onNewGame} onCheck={() => onCheck(isSwitchOn)} />

      {renderModalChildren()}
      
    </View>
  );
  
};

export default SudokuTemplate;