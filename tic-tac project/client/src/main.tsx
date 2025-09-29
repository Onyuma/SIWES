import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/tailwind.css";

import App from "./App";
import { LoginContext } from "./services/LoginContext";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <>
      <LoginContext value={{ isLoggedIn: false }}>
        <App />
      </LoginContext>
    </>
  </StrictMode>
);
