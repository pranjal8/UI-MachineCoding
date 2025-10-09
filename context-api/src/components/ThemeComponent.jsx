import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeComponent = () => {
  const theme = useContext(ThemeContext);
  return (
    <div>
      {" "}
      <div style={{ backgroundColor: theme === "dark" ? "#000" : "#fff" }}>
        Theme: {theme}
      </div>
    </div>
  );
};

export default ThemeComponent;
