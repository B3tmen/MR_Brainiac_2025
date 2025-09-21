import FontAwesome from "@expo/vector-icons/FontAwesome5";
import { SafeAreaView, ScrollView, useWindowDimensions, View } from "react-native";
import { ActivityIndicator, Searchbar, SegmentedButtons, Text } from "react-native-paper";
import { styles } from "./index.styles";
import Table from "@/components/organisms/Table/Table";
import TopPlayerCard from "@/components/organisms/TopPlayerCard/TopPlayerCard";

interface Player {
    id: number;
    rank: number;
    username: string;
    points: number;
}

interface Props {
    t: (key: string) => string;
    isLoading: boolean;
    value: string;
    onValueChange: (val: string) => void;
    searchQuery: string;
    onSearchChange: (val: string) => void;
    topPlayers: Player[];
    otherPlayers: Player[];
}

const ScoreboardTemplate = ({
  isLoading,
  value,
  onValueChange,
  searchQuery,
  onSearchChange,
  topPlayers,
  otherPlayers,
  t,
}: Props) => {
  const { width, height } = useWindowDimensions();
  const isPortrait = height > width;

  if (isLoading) {
    return (
      <SafeAreaView style={styles.root}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root}>
        <View style={isPortrait ? styles.portraitContainer : styles.landscapeContainer}>
            {/* Controls */}
            <View style={isPortrait ? styles.portraitControls : styles.landscapeControls}>
                <View>
                    <Text variant="titleMedium">{t("scoreboard.selectGame")}</Text>
                    <SegmentedButtons
                        value={value}
                        onValueChange={onValueChange}
                        buttons={[
                        {
                            icon: () => <FontAwesome size={14} name="brain" />,
                            value: "memoryMatch",
                            label: t("games.memoryMatch"),
                        },
                        {
                            icon: () => <FontAwesome size={14} name="circle" />,
                            value: "anagram",
                            label: t("games.anagram"),
                        },
                        {
                            icon: () => <FontAwesome size={14} name="puzzle-piece" />,
                            value: "sudoku",
                            label: t("games.sudoku"),
                        },
                        ]}
                    />
                </View>

                <View style={styles.searchContainer}>
                    <Text variant="titleMedium">{t("scoreboard.search")}</Text>
                    <Searchbar
                        placeholder={t("scoreboard.searchPlaceholder")}
                        value={searchQuery}
                        onChangeText={onSearchChange}
                    />
                </View>
            </View>

            {/* Content */}
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                {topPlayers.length > 0 && (
                    <View
                        style={[
                        styles.top3CardsContainer,
                        isPortrait ? null : styles.landscapeTop3,
                        ]}
                    >
                        {topPlayers[1] && (
                            <TopPlayerCard
                                rank={2}
                                username={topPlayers[1].username}
                                points={topPlayers[1].points}
                                rootStyle={{ borderColor: "#bdc3c7", borderWidth: 3 }}
                            />
                        )}

                        {topPlayers[0] && (
                            <TopPlayerCard
                                rank={1}
                                username={topPlayers[0].username}
                                points={topPlayers[0].points}
                                rootStyle={{ borderColor: "#ffd700", borderWidth: 3 }}
                            />
                        )}

                        {topPlayers[2] && (
                            <TopPlayerCard
                                rank={3}
                                username={topPlayers[2].username}
                                points={topPlayers[2].points}
                                rootStyle={{ borderColor: "#cd7f32", borderWidth: 3 }}
                            />
                        )}
                    </View>
                )}

                <View style={styles.tableContainer}>
                    <Table players={otherPlayers} loading={isLoading} />
                </View>
            </ScrollView>
        </View>
    </SafeAreaView>
  );
};

export default ScoreboardTemplate;
