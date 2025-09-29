import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./TodoComponents/App.tsx";
import { customAlphabet } from "nanoid";
const DATA = [
  {
    completed: false,
    id: `u21cs${customAlphabet("1234", 4)()}`,
    name: "Onyuma John",
  },
  {
    completed: false,
    id: `u21cs${customAlphabet("1234", 4)()}`,
    name: "Agada Hosanna",
  },
  {
    completed: true,
    id: `u21cs${customAlphabet("1234", 4)()}`,
    name: "Theresa Francis",
  },
];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App DATA={DATA} />
  </StrictMode>
);
