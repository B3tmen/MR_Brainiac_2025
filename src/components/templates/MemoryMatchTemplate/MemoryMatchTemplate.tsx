import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, ImageSourcePropType, SafeAreaView, Text, View } from "react-native";
import { styles } from "./index.styles";
import { useSQLiteContext } from "expo-sqlite";
import CustomButton from "@/components/atoms/Button/Button";
import FlippableCard from "@/components/organisms/FlippableCard/FlippableCard";
import CustomModal from "@/components/organisms/Modal/Modal";
import { Game } from "@/storage/model/game";
import { GameResults } from "@/storage/model/gameResults";
import { User } from "@/storage/model/user";
import { getGameByName } from "@/storage/repository/game-repository";
import { insertGameResult } from "@/storage/repository/gameResults-repository";
import { getActiveUser } from "@/storage/repository/user-repository";
import { GameNames } from "@/types/enums";
import { MEMORY_MATCH_DECK } from "@/util/constants";

const MemoryMatchTemplate = () => {
    const gameName = GameNames.MEMORY_MATCH;
    const db = useSQLiteContext();
    const { t } = useTranslation();

    // Create pairs of images for matching
    const createDeck = () => {
        const deck = [...MEMORY_MATCH_DECK, ...MEMORY_MATCH_DECK]; // Duplicate for pairs
        return deck.sort(() => Math.random() - 0.5); // Shuffle
    };

    // const OPTIONS = [
    //     { label: '1:00', value: '60' },
    //     { label: '3:00', value: '180' },
    //     { label: '5:00', value: '300' },
    //     { label: '10:00', value: '600' },
    // ];
    // const [time, setTime] = useState<string>();
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [matchedCards, setMatchedCards] = useState<number[]>([]);
    const [deck, setDeck] = useState<ImageSourcePropType[]>([]);
    const [showWinModal, setShowWinModal] = useState(false);

    useEffect(() => {
        if (deck.length > 0 && matchedCards.length === deck.length) {
            recordResults();
            setShowWinModal(true);
        }
    }, [matchedCards, deck]);

    const recordResults = async () => {
        try {
            if (!db) {
                console.warn("DB not available");
                return;
            }

            const activeUser: User | null = await getActiveUser();
            if (!activeUser) {
                console.warn("No active user");
                return;
            }

            const game: Game | null = await getGameByName(db, gameName);
            if (!game) {
                console.warn("Game not found:", gameName);
                return;
            }

            const gameResults: GameResults = {
                user_id: activeUser.id,
                game_id: game.id,
                score: score
            };

            const result = await insertGameResult(db, gameResults);
            console.log("SAVED SCORE: ", JSON.stringify(result));

        } catch (err) {
            console.error("Error in recordResults:", err);
        }
    }

    // Initialize the game
    const startGame = () => {
        const newDeck = createDeck();
        setDeck(newDeck);
        setScore(0);
        setMatchedCards([]);
        setFlippedCards([]);
        setShowWinModal(false);
        setStreak(0);
    };

    // Handle card flipping
    const handleFlip = (index: number) => {
        // Don't allow flipping if:
        // - Card is already flipped or matched
        // - Already 2 cards are flipped
        // - Game is won
        if (
            matchedCards.includes(index) || 
            flippedCards.includes(index) || 
            flippedCards.length >= 2 ||
            showWinModal
        ) {
            return;
        }

        const newFlippedCards = [...flippedCards, index];
        setFlippedCards(newFlippedCards);

        // If 2 cards are flipped, check for a match
        if (newFlippedCards.length === 2) {
            const [firstIndex, secondIndex] = newFlippedCards;
            
            if (deck[firstIndex] === deck[secondIndex]) {
                // Match found - calculate points based on streak
                const pointsEarned = streak > 0 ? 2 : 1;
                
                setMatchedCards([...matchedCards, firstIndex, secondIndex]);
                setScore(score + pointsEarned);
                setStreak(streak + 1); // Increase streak
                setFlippedCards([]);
            } else {
                // No match - reset streak
                setStreak(0);
                setScore(score - 0.5);
                // No match - flip back after a delay
                setTimeout(() => {
                    setFlippedCards([]);
                }, 1000);
            }
        }
    };

    // Create card data with proper image assignments
    const cardData = deck.map((image, index) => ({
        id: `card-${index}`,
        image,
        isFlipped: flippedCards.includes(index),
        isMatched: matchedCards.includes(index),
    }));

    const renderItem = ({ item, index }: { item: { id: string, image: ImageSourcePropType }, index: number }) => (
        <FlippableCard 
            key={item.id}
            frontContent={<></>}
            backImgUrl={item.image}
            isFlipped={item.isFlipped || item.isMatched}
            onFlip={() => handleFlip(index)}
            disabled={item.isMatched}
        />
    );

    return (
        <SafeAreaView style={styles.root}>
            <View style={styles.header}>
                <View style={styles.headerResults}>
                    {/* <Dropdown 
                        label="Time"
                        placeholder="Select time"
                        options={OPTIONS}
                        value={time}
                        onSelect={setTime}
                    /> */}
                    <Text>{score} pts</Text>

                    <Text>🔥 MULTIPLIER: {streak}</Text>
                </View>

                <View style={styles.headerButton}>
                    <CustomButton title="START" onPress={startGame} />
                </View>
            </View>


            <View style={styles.listContainer}>
                <FlatList
                    data={cardData}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    numColumns={3}
                    contentContainerStyle={styles.content}
                    columnWrapperStyle={styles.columnWrapper}
                    style={styles.flatList}
                    showsVerticalScrollIndicator={false}
                />
            </View>

            <CustomModal 
                visible={showWinModal} 
                onHide={() => setShowWinModal(false)}
            >
                <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{ t('games.congratulations') }!</Text>
                <Text style={styles.modalText}>{ t('games.memoryMatchWin') }</Text>
                <Text style={styles.modalScore}>{ t('games.finalScore') }: {score} { t('games.points') }</Text>
                <CustomButton 
                    title={ t('games.playAgain') }
                    onPress={startGame}
                    style={styles.modalButton}
                />
                </View>
            </CustomModal>
        </SafeAreaView>
    );
}

export default MemoryMatchTemplate;