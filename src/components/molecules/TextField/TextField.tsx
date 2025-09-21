import { Text } from "react-native-paper";
import { TextInput } from 'react-native-paper';
import { styles } from "./index.styles";
import { StyleProp, TextStyle } from "react-native";

interface Props {
    label?: string;
    isPassword?: boolean;
    icon?: React.ReactNode;
    onChangeText?: () => void;
    value?: string;
    style?: StyleProp<TextStyle>
}

export const TextField = ({ label, isPassword = false, icon, onChangeText, value,style }: Props) => {

    return(
        <TextInput
            style={[styles.rounded, style]}
            label={label}
            secureTextEntry={isPassword}
            right={icon}
            onChangeText={onChangeText}
            value={value}
        >
            
            
        </TextInput>
    );
}