const { Server } = require("socket.io");

function connect(httpServer) {
  const io = new Server(httpServer);
  let serverData = 0;
  let connectedUser = 0;

  io.on("connection", (socket) => {
    connectedUser++;
    socket.on("data", (data) => {
      serverData = data;
    });

    socket.broadcast.emit("data", serverData);
    if (connectedUser % 2 == 0) {
      io.emit("user", socket.id);
      socket.emit("just-last", "Just the last man to connect...");
      io.emit("general", "General Announcement to All...");
    }
  });
}

module.exports = connect;
