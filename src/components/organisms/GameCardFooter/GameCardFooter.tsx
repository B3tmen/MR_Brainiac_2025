import CustomButton from "@/components/atoms/Button/Button";
import CustomModal from "@/components/organisms/Modal/Modal";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Linking, TouchableOpacity, View } from "react-native";
import { Button, Divider, Text } from "react-native-paper";
import { styles } from "./index.styles";
import { useNavigation } from "expo-router";

interface Props {
    title: string;
    description: string;
    shortDescription: string;
    rules: string;
    ytLink: string;
    screenLink: string;
}

const GameCardFooter = ({ title, shortDescription, description, rules, ytLink, screenLink }: Props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const [detailsModalVisible, setDetailsModalVisible] = useState(false);
    const url = ytLink;

    const handlePress = useCallback(async () => {
        // Checking if the link is supported for links with custom URL scheme.
        const supported = await Linking.canOpenURL(url);

        if (supported) {
            // Opening the link with some app, if the URL scheme is "http" the web link should be opened
            // by some browser in the mobile
            await Linking.openURL(url);
        } 
        else {
            Alert.alert(`${t('home.unknownUrl')} ${url}`);
        }
    }, [url]);

    const renderDetailsModalChildren = () => {
        return (
            <View>
                <View>
                    <View>
                        <Text variant="titleMedium">{t("home.gameDescription")}</Text>
                        <Text>{description}</Text>
                    </View>

                    <Divider />

                    <View>
                        <Text variant="titleMedium">{t("home.gamePointRules")}</Text>
                        <Text>{rules}</Text>
                    </View>

                    <Divider />

                    <View>
                        <Text variant="titleMedium">YT Link:</Text>
                        <Text onPress={handlePress} >{url}</Text>
                    </View>
                </View>

                <View>
                    <Button mode="text" compact onPress={() => setDetailsModalVisible(!detailsModalVisible)}>
                        OK
                    </Button>
                </View>
            </View>
        );
    }

    return(
        <View style={styles.root}>
            <View style={styles.header}>
                <View style={styles.headerTitleDescription}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.description}>{shortDescription}</Text>
                </View>
                
                {/* <Link href={screenLink} >
                    {t('home.play')}
                </Link> */}
                
                <CustomButton title={t('home.play')} onPress={() => navigation.navigate(screenLink) } />
            </View>
            
            <TouchableOpacity onPress={() => setDetailsModalVisible(true)}>
                <Text style={styles.details}>{t('home.details')}</Text>
            </TouchableOpacity>
            
            <CustomModal visible={detailsModalVisible} onHide={() => {
                    
                    setDetailsModalVisible(!detailsModalVisible);
                }}>
                {renderDetailsModalChildren()}
            </CustomModal>
        </View>
    );
}

export default GameCardFooter;