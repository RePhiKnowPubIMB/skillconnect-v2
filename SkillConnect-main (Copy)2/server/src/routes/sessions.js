import { Router } from "express"
import Session from "../models/Session.js"

const router = Router()

// Get user's sessions
router.get("/", async (req, res) => {
  try {
    const sessions = await Session.find({
      $or: [{ teacherId: req.userId }, { studentId: req.userId }]
    })
    .populate('teacherId', 'name email')
    .populate('studentId', 'name email')
    .sort({ date: -1 })
    
    res.json(sessions)
  } catch (error) {
    console.error("Get sessions error:", error)
    res.status(500).json({ error: "Failed to get sessions" })
  }
})

// Create session
router.post("/create", async (req, res) => {
  try {
    const { teacherId, date, duration, subject } = req.body

    if (!teacherId || !date || !duration) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    const session = new Session({
      teacherId,
      studentId: req.userId,
      subject,
      date: new Date(date),
      duration,
      status: "scheduled"
    })

    await session.save()
    await session.populate('teacherId', 'name email')
    await session.populate('studentId', 'name email')

    res.status(201).json({ message: "Session created", data: session })
  } catch (error) {
    console.error("Create session error:", error)
    res.status(500).json({ error: "Failed to create session" })
  }
})

// Cancel session
router.put("/:sessionId/cancel", async (req, res) => {
  try {
    const session = await Session.findById(req.params.sessionId)

    if (!session) {
      return res.status(404).json({ error: "Session not found" })
    }

    if (session.teacherId.toString() !== req.userId && session.studentId.toString() !== req.userId) {
      return res.status(403).json({ error: "Unauthorized" })
    }

    session.status = "cancelled"
    await session.save()

    res.json({ message: "Session cancelled", data: session })
  } catch (error) {
    console.error("Cancel session error:", error)
    res.status(500).json({ error: "Failed to cancel session" })
  }
})

// Start session (for video)
router.post("/:sessionId/start", async (req, res) => {
  try {
    const session = await Session.findById(req.params.sessionId)

    if (!session) {
      return res.status(404).json({ error: "Session not found" })
    }

    session.status = "active"
    session.startedAt = new Date()

    // Generate session token for video service
    const sessionToken = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    session.sessionToken = sessionToken

    await session.save()

    res.json({
      message: "Session started",
      data: session,
      sessionToken,
      videoServerUrl: process.env.VIDEO_SERVER_URL || "ws://localhost:3001"
    })
  } catch (error) {
    console.error("Start session error:", error)
    res.status(500).json({ error: "Failed to start session" })
  }
})

// End session
router.post("/:sessionId/end", async (req, res) => {
  try {
    const session = await Session.findById(req.params.sessionId)

    if (!session) {
      return res.status(404).json({ error: "Session not found" })
    }

    session.status = "completed"
    session.endedAt = new Date()
    
    if (session.startedAt) {
      session.actualDuration = Math.floor((new Date().getTime() - session.startedAt.getTime()) / 1000)
    }

    await session.save()

    res.json({ message: "Session ended", data: session })
  } catch (error) {
    console.error("End session error:", error)
    res.status(500).json({ error: "Failed to end session" })
  }
})

export default router
