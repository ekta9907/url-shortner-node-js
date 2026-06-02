const { Server } = require('socket.io');


module.exports = (server) => {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // REGISTER USER
  socket.on("register", (userId) => {
    socket.join(userId); // ✅ join room
    console.log(`User ${userId} joined room`);
  });

  // PRIVATE MESSAGE
  socket.on("private_message", ({ toUserId, message }) => {
    console.log(`Sending to ${toUserId}: ${message}`);

    io.to(String(toUserId)).emit("receive_private_message", {
      message,
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
}