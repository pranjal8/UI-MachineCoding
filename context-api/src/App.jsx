import "./App.css";
import { createContext, useContext, useState } from 'react';
import { ThemeContext } from "./components/ThemeContext";

function App() {
  const [theme, setTheme] = useState("light");
  return <>
  <ThemeContext.Provider value={theme}>
 <button onClick={()=> setTheme(theme === 'light' ? 'dark' : 'light')}> Toggle Theme</button>
  </ThemeContext.Provider>
  </>;
}

export default App;
