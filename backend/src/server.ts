import "module-alias/register";
import dotenv from "dotenv";
import app from "./app";
import sequelize from "@/config/dbConfig";
import { logger } from "@/utils/logger";
import http from 'http';
import { Server } from 'socket.io';
import registerSocketEvents from "./socket";

dotenv.config();
const PORT = process.env.PORT || 5000;
const server = http.createServer(app);


const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173', 
    credentials: true,
  },
});

  registerSocketEvents(io);
(async () => {
  try {
    await sequelize.sync();
   server.listen(PORT, () => {
      logger.info(`Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error(`Failed to start server", ${err}`);
  }
})();
export { io };