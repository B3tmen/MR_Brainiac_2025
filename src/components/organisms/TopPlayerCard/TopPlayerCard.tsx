import { StyleSheet, View, ViewStyle } from "react-native";
import { Card, Text } from "react-native-paper";
import { styles } from "./index.styles";

interface Props {
    rank: number;
    username: string;
    points: number;
    rootStyle?: ViewStyle;
}

const TopPlayerCard = ({ rank, username, points, rootStyle }: Props) => {
    return (
        <Card style={rootStyle}>
            <Card.Cover source={ require('@/assets/images/player.png') } />

            <Card.Content>
                <View style={styles.cardContent}>
                    <Text variant="titleMedium">RANK: {rank}</Text>
                    <Text variant="titleMedium">{username}</Text>
                    <Text variant="titleMedium">{points}</Text>
                </View>
            </Card.Content>
        </Card>
    );
}

export default TopPlayerCard;