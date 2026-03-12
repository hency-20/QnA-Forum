import { Server, Socket } from "socket.io";

export default function registerSocketEvents(io: Server) {
  io.on("connection", (socket: Socket) => {
    console.log("🔌 New socket connected:", socket.id);

    socket.on("join-room", (room) => {
      socket.join(room);
      console.log(`Socket ${socket.id} joined room ${room}`);
    });

    socket.on("leave-room", (room) => {
      socket.leave(room);
      console.log(`Socket ${socket.id} left room ${room}`);
    });

    socket.on("disconnect", () => {
      console.log("❌ Socket disconnected:", socket.id);
    });
  });
}
