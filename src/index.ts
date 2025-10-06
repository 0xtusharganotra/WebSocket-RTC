import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

//event handler
wss.on("connection", function connection(socket) {
  console.log("user connected");

  socket.on("message", function sendmessage(data) {
    if (data.toString() === "ping") {
      socket.send("pong");
    }
  });
});
