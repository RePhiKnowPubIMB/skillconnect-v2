import express from "express"
import { createServer } from "http"
import { Server } from "socket.io"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/database.js"
import authRoutes from "./routes/auth.js"
import userRoutes from "./routes/users.js"
import messageRoutes from "./routes/messages.js"
import sessionRoutes from "./routes/sessions.js"
import courseRoutes from "./routes/courses.js"
import postRoutes from "./routes/posts.js"
import settingsRoutes from "./routes/settings.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { authMiddleware } from "./middleware/auth.js"

dotenv.config()

// Connect to MongoDB
connectDB()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
})

const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`)
  next()
})

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/courses", courseRoutes)
app.use("/api/posts", postRoutes)
app.use("/api/settings", settingsRoutes)
app.use("/api/messages", authMiddleware, messageRoutes)
app.use("/api/sessions", authMiddleware, sessionRoutes)

// Error handling middleware
app.use(errorHandler)

// Socket.IO for real-time messaging and video signaling
io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id)

  // Join a conversation room
  socket.on("join_conversation", (conversationId) => {
    socket.join(conversationId)
    console.log(`User ${socket.id} joined conversation ${conversationId}`)
  })

  // Send message
  socket.on("send_message", (data) => {
    io.to(data.conversationId).emit("receive_message", data)
  })

  // Video class - Join room
  socket.on("join_room", ({ roomId, userId, userName }) => {
    socket.join(roomId)
    socket.to(roomId).emit("user_joined", { socketId: socket.id, userId, userName })
    console.log(`User ${userName} (${socket.id}) joined room ${roomId}`)
  })

  // Video class - Leave room
  socket.on("leave_room", ({ roomId }) => {
    socket.to(roomId).emit("user_left", { socketId: socket.id })
    socket.leave(roomId)
    console.log(`User ${socket.id} left room ${roomId}`)
  })

  // WebRTC signaling for video sessions
  socket.on("video_offer", (data) => {
    socket.to(data.to).emit("video_offer", { ...data, from: socket.id })
  })

  socket.on("video_answer", (data) => {
    socket.to(data.to).emit("video_answer", { ...data, from: socket.id })
  })

  socket.on("ice_candidate", (data) => {
    socket.to(data.to).emit("ice_candidate", { ...data, from: socket.id })
  })

  // Video class - Chat message
  socket.on("chat_message", ({ roomId, message }) => {
    io.to(roomId).emit("chat_message", { ...message, socketId: socket.id })
  })

  // Video class - Screen sharing
  socket.on("screen_share_started", ({ roomId }) => {
    socket.to(roomId).emit("screen_share_started", { socketId: socket.id })
  })

  socket.on("screen_share_stopped", ({ roomId }) => {
    socket.to(roomId).emit("screen_share_stopped", { socketId: socket.id })
  })

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id)
  })
})

httpServer.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`)
  console.log(`📍 API endpoint: http://localhost:${PORT}/api`)
  console.log(`🔌 Socket.IO ready for real-time connections`)
})

export default app
