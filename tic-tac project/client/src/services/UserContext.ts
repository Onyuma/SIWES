import { createContext } from "react";

export const UserContext = createContext({
  isVerified: false,
  name: "",
  score: 0,
});
