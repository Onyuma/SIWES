import { createContext } from "react";

export const LevelContext = createContext({
  size: 1,
  color: ["red", "green", "blue", "gold"],
});
