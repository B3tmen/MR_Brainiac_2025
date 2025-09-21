import { openDatabaseAsync, SQLiteDatabase, SQLiteProvider } from "expo-sqlite";
import { createContext, useContext, useState } from "react";
import { DB_NAME, migrateDbIfNeeded } from "./database";

interface Props {
    children: React.ReactNode;
};


const StorageProvider = ({ children }: Props) => {
    const [isInitialized, setIsInitialized] = useState(false);

    const onInit = async (db: SQLiteDatabase) => {
        await migrateDbIfNeeded(db);
        setIsInitialized(true);
    };

    return (
        <SQLiteProvider databaseName={DB_NAME} onInit={onInit}>
            {children}
        </SQLiteProvider>
    );
}

export default StorageProvider;

