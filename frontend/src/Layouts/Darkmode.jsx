import { useState, useEffect } from "react";

function useDarkMode() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-body");
    } else {
      document.body.classList.remove("dark-body");
    }

    return () => {
      document.body.classList.remove("dark-body");
    };
  }, [darkMode]);

  return { darkMode, setDarkMode };
}

export default useDarkMode;
