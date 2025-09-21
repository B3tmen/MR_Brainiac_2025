import React, { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { TextInput, TextInputProps } from 'react-native-paper';

interface Props extends TextInputProps {
  placeholder: string;
  isPassword?: boolean;
  rightIcon?: ReactNode;
}

function TextInputField({ placeholder, isPassword, rightIcon, ...rest }: Props) {
  return (
    <TextInput 
      style={styles.input} 
      placeholder={placeholder} 
      {...rest} 
      secureTextEntry={isPassword} 
      right={rightIcon}
    />
  );
  
};

export default TextInputField;

const styles = StyleSheet.create({
  input: {
    width: '100%',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
});
