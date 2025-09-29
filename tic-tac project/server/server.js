/* eslint-disable @typescript-eslint/no-require-imports */
const express = require("express");
const path = require("path");
const auth = require("./middleware/auth");
const app = express();
const router = require("./routes/apisRoute");
const http = require("http");
const server = http.createServer();
const { Server } = require("socket.io");
const socket = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Access-Control-Allow-Origin"],
    credentials: true,
  },
});

socket.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
});

app.use([
  express.static(path.join(__dirname, "..", "client", "new.html")),
  express.json(),
  express.urlencoded({ extended: false }),
]);

app.use("/apis/create", [auth]);
app.use("/apis", router);

app.patch("/apis/user/:id/", (req, res) => {
  const { id } = req.params;
  const { name, major } = req.body;
  res.send({ id, name, major });
  res.end();
});

app.all("/*new", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "client", "new.html"));
});

app.listen(5000, () => {
  console.log("Server listening to post 5000...");
});
