import { createContext, useContext } from "react";

const ThemeContext = createContext({
    isDarkMode: true,
    toggleTheme: () => {},
});

export const ThemeUnitProvider = ThemeContext.Provider;

export default function useTheme() {
    return useContext(ThemeContext);
}
