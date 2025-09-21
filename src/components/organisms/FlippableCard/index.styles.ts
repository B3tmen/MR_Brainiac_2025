import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    flipCard: {
        backfaceVisibility: 'hidden',
    },

    front: {
        position: 'absolute',
    },

    back: {
        position: 'relative',
    },

    cardFront: {
        backgroundColor: '#2c3e50',
        width: 100,
        height: 200,
        margin: 8,
    },

    cardBack: {
        width: 100,
        height: 200,
        margin: 8,
    },
});
