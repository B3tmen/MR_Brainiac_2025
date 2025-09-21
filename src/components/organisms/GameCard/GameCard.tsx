import GameCardFooter from "@/components/organisms/GameCardFooter/GameCardFooter";
import { GameCardProps } from "@/types";
import { Card } from "react-native-paper";
import { styles } from "./index.styles";


const GameCard = ({ footerTitle, shortDescription, description, rules, ytLink, imgLink, screenLink }: GameCardProps) => {

    return(
        <Card style={styles.root}>
            <Card.Cover source={ imgLink } resizeMode="contain" />
            <Card.Content>
                <GameCardFooter title={footerTitle} shortDescription={shortDescription} description={description} rules={rules} ytLink={ytLink} screenLink={screenLink} />
            </Card.Content>
        </Card>
    );
}

export default GameCard;