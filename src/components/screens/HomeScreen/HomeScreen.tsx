import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native";
import { GameCardProps } from "@/types";
import HomeTemplate from "@/components/templates/HomeTemplate/HomeTemplate";

const HomeScreen = () => {
    const { t } = useTranslation();

    const gamesData: GameCardProps[] = [
        {
            footerTitle: t('games.memoryMatch'),
            shortDescription: t('games.memoryMatchShortDescription'),
            description: t('games.memoryMatchDescription'),
            rules: t('games.memoryMatchPointRules'),
            ytLink: "https://www.youtube.com/watch?v=oFfYmrGeTPs&ab_channel=TripleSGames",
            imgLink: require('@/assets/images/memoryMatch.png'),
            screenLink: 'memoryMatch'
        },
        {
            footerTitle: t('games.anagram'),
            shortDescription: t('games.anagramShortDesription'),
            description: t('games.anagramDescription'),
            rules: t('games.anagramPointRules'),
            ytLink: "https://www.youtube.com/watch?v=xrom8e-E9y8&ab_channel=Ezlesson",
            imgLink:  require('@/assets/images/anagrams.jpg'),
            screenLink: 'anagrams'
        },
        {
            footerTitle: t('games.sudoku'),
            shortDescription: t('games.sudokuShortDescription'),
            description: t('games.sudokuDescription'),
            rules: t('games.sudokuPointRules'),
            ytLink: "https://www.youtube.com/watch?v=8zRXDsGydeQ&ab_channel=TripleSGames",
            imgLink: require('@/assets/images/sudoku.png'),
            screenLink: 'sudoku'
        },
    ];

    return(
        <SafeAreaView style={{ height: '100%', justifyContent: 'center', alignItems: 'center' }}>
            <HomeTemplate gamesData={gamesData} />
        </SafeAreaView>
    );
}

export default HomeScreen;