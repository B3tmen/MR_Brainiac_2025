import React, { useState } from 'react';
import { Text, TextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { Alert, TouchableOpacity } from 'react-native';
import { AuthRequest, User } from '@/storage/model/user';
import { ButtonPrimary } from '@/components/atoms/ButtonPrimary/ButtonPrimary';
import AuthForm from '@/components/molecules/AuthForm/AuthForm';
import AuthTemplate from '@/components/templates/AuthTemplate/AuthTemplate';
import { useAuthContext } from '@/context/AuthContext';
import { useTranslation } from 'react-i18next';
import { router } from "expo-router";
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';


function LoginScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [username, setUsername] = useState('');
  const [isPassword, setIsPassword] = useState(true);
  const [password, setPassword] = useState('');
  const { login } = useAuthContext();

  const headerSection = (
    <Text variant='displayMedium' style={{ textAlign: 'center' }}>
      {t('auth.login')}
    </Text>
  );

  const rightIcon = (
    <TextInput.Icon
      style={{ alignSelf: 'center' }}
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

  // In case you want to export the database, testing only
  // const exportDatabase = async () => {
  //   try {
  //     // Use the correct path format for Expo
  //     const dbName = 'brainiac.db';
  //     const sqliteDir = `${FileSystem.documentDirectory}SQLite/`;
  //     const dbPath = `${sqliteDir}${dbName}`;
      
  //     console.log('Looking for database at:', dbPath);
      
  //     // Check if file exists
  //     const fileInfo = await FileSystem.getInfoAsync(dbPath);
      
  //     if (fileInfo.exists) {
  //       console.log('Database found! File size:', fileInfo.size);
        
  //       // Share the file
  //       await Sharing.shareAsync(dbPath, {
  //         mimeType: 'application/x-sqlite3',
  //         dialogTitle: 'Export Database',
  //         UTI: 'public.database'
  //       });
  //     } else {
  //       console.log('Database file does not exist at path:', dbPath);
  //       console.log('Available files in SQLite directory:');
        
  //       // List all files in the SQLite directory to debug
  //       try {
  //         const files = await FileSystem.readDirectoryAsync(sqliteDir);
  //         console.log('Files in SQLite directory:', files);
  //       } catch (dirError) {
  //         console.log('SQLite directory error:', dirError);
  //       }
  //     }
  //   } catch (error) {
  //     console.error('Error exporting database:', error);
  //   }
  // };


  const onLogin = async () => {
    const loginRequest: AuthRequest = {
      username: username,
      password: password
    };

    const loginSuccess  = await login(loginRequest);
    if(loginSuccess) {
      router.replace('/(tabs)');
    }
    else {
      Alert.alert(
        t('auth.loginError'),
        t('auth.checkCredentialsMsg'),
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
      <ButtonPrimary title= {t('auth.login')} onPress={onLogin} />
      <TouchableOpacity onPress={() => navigation.navigate('register')}>
        <Text style={{ marginTop: 10, textAlign: 'center' }} variant='titleMedium'>
          {t('auth.noAccountRegister')}
        </Text>
      </TouchableOpacity>
      {/* <ButtonPrimary title="Export Database" onPress={exportDatabase} /> */}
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

export default LoginScreen;
