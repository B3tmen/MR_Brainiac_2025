import { Platform, StatusBar, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    // root: {
    //     flex: 1,
    //     backgroundColor: "white",
    //     paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    //     width: '80%',
    // },

    // cardContainer: {
    //     display: 'flex',
    //     gap: '20px',
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     height: '100%'
    // }

    root: {
        flex: 1,
        backgroundColor: "white",
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
        width: '100%',
    },
    header: {
        padding: 16,
    },
    cardContainer: {
        width: '100%',
        display: 'flex',
        marginBottom: 10,
        height: '100%'
    },
    cardContainerContent: {
        width: '100%',
        display: 'flex',
        gap: 20,
        alignItems: 'center'
    },
});