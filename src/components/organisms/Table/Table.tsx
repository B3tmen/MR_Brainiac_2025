import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, DataTable, Text } from "react-native-paper";

interface Player {
    id: number;
    rank: number;
    username: string;
    points: number;
}

interface TableProps {
    players: Player[];
    loading?: boolean;
}

const Table = ({ players, loading = false }: TableProps) => {
    const { t } = useTranslation();
    const [page, setPage] = useState<number>(0);
    const [numberOfItemsPerPageList] = useState([10, 25, 50]);
    const [itemsPerPage, onItemsPerPageChange] = useState(
        numberOfItemsPerPageList[0]
    );

    const from = page * itemsPerPage;
    const to = Math.min((page + 1) * itemsPerPage, players.length);

    useEffect(() => {
        setPage(0);
    }, [itemsPerPage, players]);

    if (loading) {
        return (
            <DataTable>
                <DataTable.Header>
                    <DataTable.Title>{t('scoreboard.rank')}</DataTable.Title>
                    <DataTable.Title>{t('scoreboard.username')}</DataTable.Title>
                    <DataTable.Title numeric>{t('scoreboard.points')}</DataTable.Title>
                </DataTable.Header>
                <DataTable.Row>
                    <DataTable.Cell colSpan={3}>
                        <ActivityIndicator />
                    </DataTable.Cell>
                </DataTable.Row>
            </DataTable>
        );
    }

    if (players.length === 0) {
        return (
            <DataTable>
                <DataTable.Header>
                    <DataTable.Title>{t('scoreboard.rank')}</DataTable.Title>
                    <DataTable.Title>{t('scoreboard.username')}</DataTable.Title>
                    <DataTable.Title numeric>{t('scoreboard.points')}</DataTable.Title>
                </DataTable.Header>
                <DataTable.Row>
                    <DataTable.Cell colSpan={3} style={{ justifyContent: 'center' }}>
                        <Text>{t('scoreboard.noPlayersFound')}</Text>
                    </DataTable.Cell>
                </DataTable.Row>
            </DataTable>
        );
    }

    return (
        <DataTable>
            <DataTable.Header>
                <DataTable.Title>{t('scoreboard.rank')}</DataTable.Title>
                <DataTable.Title>{t('scoreboard.username')}</DataTable.Title>
                <DataTable.Title numeric>{t('scoreboard.points')}</DataTable.Title>
            </DataTable.Header>

            {players.slice(from, to).map((player) => (
                <DataTable.Row key={`${player.id}-${player.rank}`}>
                    <DataTable.Cell>{player.rank}</DataTable.Cell>
                    <DataTable.Cell>{player.username}</DataTable.Cell>
                    <DataTable.Cell numeric>{player.points}</DataTable.Cell>
                </DataTable.Row>
            ))}

            <DataTable.Pagination
                page={page}
                numberOfPages={Math.ceil(players.length / itemsPerPage)}
                onPageChange={(page) => setPage(page)}
                label={`${from + 1}-${to} ${t("scoreboard.tableNumberOfLabel")} ${players.length}`}
                numberOfItemsPerPageList={numberOfItemsPerPageList}
                numberOfItemsPerPage={itemsPerPage}
                onItemsPerPageChange={onItemsPerPageChange}
                showFastPaginationControls
                selectPageDropdownLabel={t("scoreboard.tableRowsPerPageLabel")}
            />
        </DataTable>
    );
};

export default Table;