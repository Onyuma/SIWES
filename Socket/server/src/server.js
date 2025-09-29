const http = require("http");
const app = require("./app");
const connect = require("./socket");
const httpServer = http.createServer(app);

connect(httpServer);

const PORT = 3000;
httpServer.listen(PORT, () => {
  console.log(`SOCKET.IO Server listening to port ${PORT}...`);
});
