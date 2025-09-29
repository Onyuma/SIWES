const http = require("http");
const server = http.createServer();
const { Server } = require("socket.io");

const socket = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  },
});

socket.on("connect", (socke) => {
  console.log("User connect:", socke.id);
});

setInterval(() => {
  socket.send(new Date().getSeconds());
}, 1000);

server.listen(1111, undefined, undefined, () => {
  console.log("Server is running on port 1111");
});
