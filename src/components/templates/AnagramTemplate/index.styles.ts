import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  status: {
    fontSize: 20,
    marginBottom: 20,
    color: '#666',
    textAlign: 'center',
  },
  board: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
  },
  square: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#999',
    justifyContent: 'center',
    alignItems: 'center',
  },
  squareText: {
    fontSize: 32, // slightly smaller than tic tac toe
    fontWeight: 'bold',
    color: '#333',
  },
  // New styles for Anagram controls
  controls: {
    flexDirection: 'row',
    flexWrap: 'wrap',       // allow wrapping to new line if needed
    justifyContent: 'center',
    marginTop: 10,
    gap: 10,                // if RN version supports gap
  },
  controlButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    margin: 5,              // spacing between buttons if gap not supported
  },
  controlButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  // Optional: display selected word as user taps letters
  userWord: {
    fontSize: 24,
    fontWeight: '600',
    marginVertical: 10,
    color: '#000',
  },
});