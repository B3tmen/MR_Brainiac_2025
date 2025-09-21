import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  input: string;
}

function UserInput({ input }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{input}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 16,
    marginVertical: 16,
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 24,
    textAlign: 'center',
    letterSpacing: 2,
  },
});

export default UserInput;