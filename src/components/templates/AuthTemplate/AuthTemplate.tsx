import { SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";
import { ReactNode } from "react";

import { styles } from "./index.styles";

interface Props {
    headerSection: ReactNode;
    formSection: ReactNode;
    buttonSection: ReactNode;
}

const AuthTemplate = ({ headerSection, formSection, buttonSection }: Props) => {

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.formSection}>{headerSection}</View>
            <View style={styles.formSection}>{formSection}</View>
            <View style={styles.buttonSection}>{buttonSection}</View>
        </SafeAreaView>
    );
}
export default AuthTemplate;