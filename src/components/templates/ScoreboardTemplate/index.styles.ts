import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#fff',
    },
    // Main container styles
    portraitContainer: {
        flex: 1,
        flexDirection: 'column',
    },
    landscapeContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    // Controls section styles
    portraitControls: {
        padding: 16,
    },
    landscapeControls: {
        width: 300,
        padding: 16,
        borderRightWidth: 1,
        borderRightColor: '#e0e0e0',
    },
    searchContainer: {
        marginTop: 16,
    },
    // ScrollView styles
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
    },
    
    // Top 3 cards styles
    top3CardsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    landscapeTop3: {
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: 20,
    },
    // Table container
    tableContainer: {
        flex: 1,
    },
    
});