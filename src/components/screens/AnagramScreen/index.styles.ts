import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  status: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  board: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
  square: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 5,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#3498db',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedSquare: {
    backgroundColor: '#e3f2fd',
    borderColor: '#1e88e5',
  },
  squareText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  controls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  controlButton: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    minWidth: '48%',
    alignItems: 'center',
    marginBottom: 10,
  },
  foundWordsContainer: {
    height: 150, // Fixed height to enable scrolling
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 15,
  },
  foundWordsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
  },
  foundWordsList: {
    flex: 1,
  },
  foundWord: {
    fontSize: 16,
    padding: 5,
    color: '#27ae60',
  },
});