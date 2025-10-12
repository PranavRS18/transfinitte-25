import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from './routes/auth.js'
import flowRoute from './routes/flow.js'
import workspaceRoutes from './routes/workspaces.js'
import userRoutes from './routes/users.js'
import customRoutes from "./routes/customNode.js"
import chatbotRoutes from './routes/chatbot.js'
import http from "http";
import { Server } from "socket.io";

const app = express();
app.use(express.json())
const PORT = process.env.PORT || 8000;
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // tighten this later
  },
});

export { io };

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinRoom", (workspaceId) => {
    socket.join(workspaceId);
    console.log(`User joined room ${workspaceId}`);
  });

   socket.on("progress", (data) => {
    console.log("Progress from worker:", data);
    
    const { workspaceId } = data;
    if (workspaceId) {
      // Emit to all clients in the workspace room
      io.to(workspaceId).emit("progress", data);
    } else {
      // fallback: emit to all connected clients
      io.emit("progress", data);
    }
  });
});

app.get("/", (req, res) => {
  res.send(`
    <h2 style="text-align:center">Welcome to the Transfinitte-25 Backend Server ahhh</h2>
  `);
});

app.use('/auth',authRoutes);
app.use("/task", flowRoute);
app.use('/workspaces', workspaceRoutes);
app.use("/customNode",customRoutes);
app.use('/users', userRoutes);
app.use('/chatbot', chatbotRoutes)


server.listen(8000, () => console.log("API + Socket server running on 8000"));