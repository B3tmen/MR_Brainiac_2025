import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cell: { justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' },
  selectedCell: { backgroundColor: '#e6f7ff' },
  bottomBorder: { borderBottomWidth: 2, borderBottomColor: '#000' },
  rightBorder: { borderRightWidth: 2, borderRightColor: '#000' },
  initialCell: {
    backgroundColor: '#f0f0f0', // Light gray for prefilled cells
  },
});