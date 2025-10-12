import { io } from "socket.io-client";

const socket = io(`${import.meta.env.VITE_BACKEND_URL}`, {
  transports: ["websocket"], 
});

export default socket;
// src/socket.ts
import { io } from "socket.io-client";

const socket = io(`${import.meta.env.VITE_BACKEND_URL}`, {
  transports: ["websocket"], 
});

export default socket;
