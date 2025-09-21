import TextInputField from '@/components/atoms/TextInputField/TextInputField';
import React, { ReactNode } from 'react';
import { View } from 'react-native';

interface Props {
  fields: { placeholder: string; isPassword: boolean, rightIcon?: ReactNode, value: string; onChangeText: (text: string) => void }[];
}

function AuthForm({ fields }: Props) {
  return (
    <View style={{ width: '100%' }}>
      {fields.map((field, idx) => (
        <TextInputField
          key={idx}
          placeholder={field.placeholder}
          isPassword={field.isPassword}
          rightIcon={field.rightIcon}
          value={field.value}
          onChangeText={field.onChangeText}
        />
      ))}
    </View>
  );
};

export default AuthForm;