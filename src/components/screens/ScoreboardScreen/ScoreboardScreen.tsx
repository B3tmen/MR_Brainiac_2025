import { useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { useTranslation } from "react-i18next";
import ScoreboardTemplate from "@/components/templates/ScoreboardTemplate/ScoreboardTemplate";
import { getAllResultsByGame } from "@/storage/repository/gameResults-repository";
import { getUserById } from "@/storage/repository/user-repository";

interface Player {
    id: number;
    rank: number;
    username: string;
    points: number;
}

const ScoreboardScreen = () => {
    const { t } = useTranslation();
    const db = useSQLiteContext();

    const [value, setValue] = useState("memoryMatch");
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [topPlayers, setTopPlayers] = useState<Player[]>([]);
    const [otherPlayers, setOtherPlayers] = useState<Player[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
            // only depends on value + db
            let gameId = 0;
            if (value === "memoryMatch") gameId = 1;
            else if (value === "anagram") gameId = 2;
            else if (value === "sudoku") gameId = 3;

            const results = await getAllResultsByGame(db, gameId);
            const playersWithDetails = await Promise.all(
                results.map(async (result) => {
                const user = await getUserById(db, result.user_id);
                return {
                    username: user?.username || "Unknown",
                    points: result.score,
                    id: result.user_id,
                } as Player;
                })
            );

            setTopPlayers(playersWithDetails.slice(0, 3));
            setOtherPlayers(
                playersWithDetails.slice(3).map((p, i) => ({
                ...p,
                rank: i + 4,
                }))
            );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [value, db]);

    const filteredPlayers = otherPlayers.filter((p) => {
        const query = searchQuery.toLowerCase();

        return (
            p.username.toLowerCase().includes(query) ||
            p.points.toString().includes(query)
        );
    });

    return (
        <ScoreboardTemplate
            t={t}
            isLoading={loading}
            value={value}
            onValueChange={setValue}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            topPlayers={topPlayers}
            otherPlayers={filteredPlayers}
        />
    );
};

export default ScoreboardScreen;
