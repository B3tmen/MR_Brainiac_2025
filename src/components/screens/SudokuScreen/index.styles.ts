import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  boardContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  board: {
    borderWidth: 2,
    borderColor: '#000',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  cellText: {
    fontSize: 20,
  },
  initialCellText: {
    fontWeight: 'bold',
    color: '#000',
  },
  userCellText: {
    color: 'blue',
  },
  selectedCell: {
    backgroundColor: '#e6f7ff',
  },
  cellBottomBorder: {
    borderBottomWidth: 2,
    borderBottomColor: '#000',
  },
  cellRightBorder: {
    borderRightWidth: 2,
    borderRightColor: '#000',
  },
  numberPad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 20,
  },
  numberButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
  numberText: {
    fontSize: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  actionButton: {
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
  },
});