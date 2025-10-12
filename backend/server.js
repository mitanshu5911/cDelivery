const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();
const cloudinary = require('cloudinary').v2;
const http = require("http");
const { Server } = require("socket.io");
const Chat = require("./models/Chat");

// Initialize app
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Cloudinary setup
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Connect to MongoDB
connectDB();

// API routes
app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/Student'));
app.use('/api', require('./routes/request'));
app.use('/api/chat', require('./routes/chat'));

// Create HTTP server for Socket.io
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: "*", // Replace with frontend URL in production
    methods: ["GET", "POST"]
  }
});

// Socket.IO logic
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // Join a room for a specific requestId
  socket.on("joinRoom", (requestId) => {
    socket.join(String(requestId));
    console.log(`User ${socket.id} joined room ${requestId}`);
  });

  // Typing indicator
  socket.on("typing", ({ requestId, userId }) => {
    socket.to(String(requestId)).emit("typing", { userId });
  });

  // Send message
  socket.on("sendMessage", async ({ requestId, sender, text }) => {
  try {
    // Find or create chat
    let chat = await Chat.findOne({ requestId });
    if (!chat) {
      chat = await Chat.create({ requestId, participants: [sender], messages: [] });
    }

    // Optional: if sender not in participants, add them
    if (!chat.participants.some(p => String(p) === String(sender))) {
      chat.participants.push(sender);
    }

    // Save message
    const message = { sender, text, timestamp: new Date() };
    chat.messages.push(message);
    await chat.save();

    // Emit message to all in the room
    io.to(String(requestId)).emit("receiveMessage", message);
  } catch (err) {
    console.error("Error sending message:", err);
    socket.emit("errorMessage", "Server error while sending message");
  }
});
  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
