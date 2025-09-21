import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    root: {
        flex: 1,
    },

    header: {
        padding: 12
    },
    headerResults: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    headerButton: {
        alignItems: 'center',
        
    },

    content: {
        padding: 10,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        
    },
    listContainer: {
        flex: 1,
    },
    flatList: {
        flex: 1,
    },

    modalContent: {
        alignItems: 'center',
        padding: 20,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    modalText: {
        fontSize: 18,
        marginBottom: 10,
    },
    modalScore: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#4CAF50',
    },
    modalButton: {
        width: '100%',
        marginTop: 10,
    },
});