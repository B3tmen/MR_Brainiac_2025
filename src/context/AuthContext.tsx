// context/AuthProvider.tsx
import i18n from "@/i18n";
import { AuthRequest } from "@/storage/model/user";
import { saveActiveUser } from "@/storage/repository/user-repository";
import { languageService } from "@/storage/service/language-service";
import { userService } from "@/storage/service/user-service";
import { useSQLiteContext } from "expo-sqlite";
import React, { createContext, useContext, useState } from "react";

type AuthContextType = {
  isLoggedIn: boolean | null;
  login: (req: AuthRequest) => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const db = useSQLiteContext();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  // load auth state once on mount
  // useEffect(() => {
  //   (async () => {
  //     const stored = await secureStoreService.getItemAsync(AUTH_KEY);
  //     setIsLoggedIn(stored === "true");
  //   })();
  // }, []);

  const login = async (req: AuthRequest) => {
    const user = await userService.loginUser(db, req);

    if (user) {
      await saveActiveUser(user);
      const language = await languageService.getSavedLanguage(db);
      i18n.changeLanguage(language);
      
      setIsLoggedIn(true);

      console.log(`Logged in user: ${JSON.stringify(user)}, language: ${language}` );
      return true;
    }
    return false;
  };

  const logout = async () => {
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  ); 
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used inside AuthProvider");
  return ctx;
};
