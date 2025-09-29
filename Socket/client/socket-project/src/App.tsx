import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import socket from "socket.io-client";
import ConnectedUser from "./ui/ConnectedUser";
const io = socket("/");

function App() {
  const [count, setCount] = useState(0);
  // const [data, setData] = useState(0);
  const [firstUser, setFirstUser] = useState("");
  const [lastUser, setLastUser] = useState("");

  io.on("connect", () => {
    console.log(`Connected as ${io.id}`);
    setFirstUser(io.id!);
    io.on("user", (id) => {
      if (io.id == id) {
        setLastUser(id);
      }
    });

    io.on("general", (data) => {
      console.log(data);
      // setData(data);
    });

    io.on("just-last", (data) => {
      console.log(data);
    });
  });

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      {<ConnectedUser userID={firstUser} otherID={lastUser} />}
      <h1>Vite + React</h1>
      <div className="card">
        <button
          onClick={() => {
            setCount((count) => count + 1);
            io.emit("data", count);
          }}
        >
          count is {"data"}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
