const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// 靜態頁面：讓手機打開輸入頁面
app.use(express.static(__dirname));

// 電腦端連上來之後，我們儲存連線
let desktopSocket = null;

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("register", (role) => {
    if (role === "desktop") {
      desktopSocket = socket;
      console.log("Registered as desktop");
    }
  });

  socket.on("text", (msg) => {
    console.log("Received text from phone:", msg);
    if (desktopSocket) {
      desktopSocket.emit("text", msg);
    }
  });

  socket.on("disconnect", () => {
    if (desktopSocket === socket) {
      desktopSocket = null;
    }
    console.log("Client disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
