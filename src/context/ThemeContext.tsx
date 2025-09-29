import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface ThemeContextType {
  theme: string;
  changeTheme: () => string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}
function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const theme = localStorage.getItem("theme") || "light";
    setTheme(theme);
    document.body.classList.add(theme);
  }, []);

  function changeTheme() {
    const changedTheme = theme === "dark" ? "light" : "dark";
    setTheme(changedTheme);
    localStorage.setItem("theme", changedTheme);
    document.body.classList.toggle("dark");
    return changedTheme;
  }

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined)
    throw new Error("ThemeContext was used outside of the ThemeProvider!");

  return context;
}

export { ThemeProvider, useTheme };
