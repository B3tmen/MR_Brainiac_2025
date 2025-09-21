import React, { useState } from 'react';
import { Alert, TouchableOpacity } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { useSQLiteContext } from 'expo-sqlite';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { AuthRequest, User } from '@/storage/model/user';
import { userService } from '@/storage/service/user-service';
import { ButtonPrimary } from '@/components/atoms/ButtonPrimary/ButtonPrimary';
import AuthForm from '@/components/molecules/AuthForm/AuthForm';
import AuthTemplate from '@/components/templates/AuthTemplate/AuthTemplate';

function RegisterPage() {
  const db = useSQLiteContext();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [username, setUsername] = useState('');
  const [isPassword, setIsPassword] = useState(false);
  const [password, setPassword] = useState('');

  const headerSection = (
    <Text variant='displayMedium' style={{ textAlign: 'center' }}>
      {t('auth.register')}
    </Text>
  );

  const rightIcon = (
    <TextInput.Icon
      icon={isPassword ? 'eye' : 'eye-off'} // Changes icon based on visibility
      onPress={() => setIsPassword(!isPassword)} // Toggles visibility
    />
  );

  const formSection = (
    <AuthForm
      fields={[
        { placeholder: t('auth.usernamePlaceholder'), isPassword: false, value: username, onChangeText: setUsername },
        { placeholder: t('auth.passwordPlaceholder'), isPassword: isPassword, rightIcon: rightIcon, value: password, onChangeText: setPassword },
      ]}
    />
  );

  const tryRegister = async (registerRequest: AuthRequest): Promise<User | null> => {
    return await userService.registerUser(db, registerRequest);
  }

  const onRegister = async () => {
    const registrationRequest: AuthRequest = {
      username: username,
      password: password
    };
    try{
      const user = await tryRegister(registrationRequest);
      if(user) {
        Alert.alert(
          t('auth.registrationSuccessful'),
          t('auth.loginRedirectionMsg'),
          [
            {
              text: 'OK',
              style: 'cancel',
            },
          ],
          {
            cancelable: true,
          },
        );

        navigation.navigate('login');
      }
    } catch(error) {
      Alert.alert(
        t('auth.registrationError'),
        t('auth.usernameTakenMsg'),
        [
          {
            text: 'OK',
            style: 'cancel',
          },
        ],
        {
          cancelable: true,
        },
      );
    }
  }
  
  const buttonSection = (
    <>
      <ButtonPrimary title={t('auth.register')} onPress={onRegister} />
      <TouchableOpacity onPress={() => navigation.navigate('login')}>
        <Text style={{ marginTop: 10, textAlign: 'center' }} variant='titleMedium'>
          {t('auth.haveAccountLogin')}
        </Text>
      </TouchableOpacity>
    </>
  );
  
  return (
    <AuthTemplate
      headerSection={headerSection}
      formSection={formSection}
      buttonSection={buttonSection}
    />
  );
};

export default RegisterPage;