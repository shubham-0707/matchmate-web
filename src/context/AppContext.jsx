import { createContext, useContext, useState, useCallback } from 'react';
import { CURRENT_USER, TEAMS } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [isDark, setIsDark] = useState(true);
  const [user, setUser] = useState(null);
  const [favoriteTeamId, setFavoriteTeamId] = useState('mi');

  const toggleTheme = useCallback(() => setIsDark(d => !d), []);
  const login = useCallback((name) => setUser({ ...CURRENT_USER, displayName: name || CURRENT_USER.displayName, favoriteTeamId }), [favoriteTeamId]);
  const logout = useCallback(() => setUser(null), []);
  const selectTeam = useCallback((teamId) => setFavoriteTeamId(teamId), []);

  return (
    <AppContext.Provider value={{ isDark, toggleTheme, user, login, logout, favoriteTeamId, selectTeam, setUser }}>
      <div className={isDark ? 'theme-dark' : 'theme-light'}>{children}</div>
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
