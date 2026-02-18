import { createContext, useState } from "react";

//create a context
export const ThemeContext = createContext();

//create a provider
export const ThemeProvider = ({ children }) => {
  //theme gobal state
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
};
