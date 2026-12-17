import { useContext } from "react";
import ThemeContext from "./ThemeContext";

/** Custom hook to read the current theme and toggle function. */
export function useTheme() {
  return useContext(ThemeContext);
}
