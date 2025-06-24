
import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import path from "path";
import { Server } from "socket.io";
import http from "http";
import cors from "cors";
import cookieParser from "cookie-parser";

import userRoutes from "./routes/userRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import predictRoutes from "./routes/predictRoutes.js";
// import cropPredictRoutes from "./routes/cropPredictRoutes.js";
import farmerCropRoutes from "./routes/farmerCropRoutes.js";
import { notFound, errorHandler } from "./middlewares/errorMiddleware.js";

dotenv.config();
connectDB();


const app = express();
const server = http.createServer(app);
const __dirname1 = path.resolve();

// Middleware
app.use(express.json()); // Accept JSON data
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// app.use(cors({
//   // origin: ["http://localhost:5173", "http://localhost:3000"], 
//   origin: process.env.CORS_ORIGIN,
//   credentials: true,
// }));

app.use(cors())

// API Routes
app.use("/api/v1/predict", predictRoutes);
// app.use("/api/v1/croppredict", cropPredictRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/farmercrops", farmerCropRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/message", messageRoutes);
let latestMoisture=0;
app.post('/api/soil', (req, res) => {
  const { moisture } = req.body;
  latestMoisture = moisture;
  console.log("Received moisture:", moisture);
  res.sendStatus(200);
});

app.get('/api/soil', (req, res) => {
  res.json({ moisture: latestMoisture });
});

// Deployment Setup
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname1, "/frontend/build")));
  app.get("*", (req, res) =>
    res.sendFile(path.resolve(__dirname1, "frontend", "build", "index.html"))
  );
} else {
  app.get("/", (req, res) => {
    res.send("API is running..");
  });
}

// Error Handling Middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`🚀 Server running on PORT ${PORT}...`)
);

// Socket.io Configuration
const io = new Server(server, {
  pingTimeout: 60000,
  cors: {
    origin: ["http://localhost:5173", "http://localhost:3000"], // Allow both Vite & React Dev Server
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("✅ New user connected:", socket.id);

  socket.on("setup", (userData) => {
    socket.join(userData._id);
    socket.emit("connected");
  });

  socket.on("join chat", (room) => {
    socket.join(room);
    console.log("👤 User joined room:", room);
  });

  socket.on("typing", (room) => socket.to(room).emit("typing"));
  socket.on("stop typing", (room) => socket.to(room).emit("stop typing"));

  socket.on("new message", (newMessageReceived) => {
    const chat = newMessageReceived.chat;
    if (!chat.users) {
      console.log("❌ Chat users not defined");
      return;
    }

    chat.users.forEach((user) => {
      if (user._id === newMessageReceived.sender._id) return;
      socket.to(user._id).emit("message received", newMessageReceived);
    });
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});
