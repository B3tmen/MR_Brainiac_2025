import { FlatList, SafeAreaView, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { styles } from "./index.styles";
import React from "react";
import { globalStyles } from "@/styles/global.styles";
import GameCard from "@/components/organisms/GameCard/GameCard";
import { GameCardProps } from "@/types";

interface Props {
    gamesData: GameCardProps[];
}

const HomeTemplate = ({ gamesData }: Props) => {
    const { t } = useTranslation();

    return(
        <SafeAreaView style={styles.root}>
            <View style={styles.header}>
                <Text style={globalStyles.title}>{t('home.title')}</Text>
                <Text style={globalStyles.subtitle}>{t('home.subtitle')}</Text>
            </View>

            <FlatList
                style={styles.cardContainer}
                data={gamesData}
                renderItem={({ item }) => (
                    <GameCard
                        footerTitle={item.footerTitle}
                        shortDescription={item.shortDescription}
                        description={item.description}
                        rules={item.rules}
                        ytLink={item.ytLink}
                        imgLink={item.imgLink}
                        screenLink={item.screenLink}
                    />
                )}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={styles.cardContainerContent} // optional styling
            />
            
        </SafeAreaView>
    );
}

export default HomeTemplate;