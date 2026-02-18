import { useContext } from "react";
import "./App.css";
import { ThemeContext } from "./context/ThemeContext";
import LoginPage from "./LoginPage";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      {/* <div
        style={{
          background: theme === "light" ? "#fff" : "#333",
          color: theme === "light" ? "#000" : "#fff",
          height: "100vh",
          width: "100vw",
          padding: "20px",
        }}
      >
        <h1>Current Theme : {theme}</h1>
        <button onClick={toggleTheme}>Change Theme</button>
      </div> */}

      <LoginPage />
    </>
  );
}

export default App;
