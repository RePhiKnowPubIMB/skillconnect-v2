import { Router } from "express"
import Message from "../models/Message.js"
import Conversation from "../models/Conversation.js"

const router = Router()

// Get conversations for user
router.get("/conversations", async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.userId
    })
    .populate('participants', 'name email')
    .sort({ lastMessageTime: -1 })
    
    res.json(conversations)
  } catch (error) {
    console.error("Get conversations error:", error)
    res.status(500).json({ error: "Failed to get conversations" })
  }
})

// Get messages in a conversation
router.get("/conversations/:conversationId", async (req, res) => {
  try {
    const messages = await Message.find({
      conversationId: req.params.conversationId
    })
    .populate('senderId', 'name email')
    .populate('recipientId', 'name email')
    .sort({ createdAt: 1 })
    
    res.json(messages)
  } catch (error) {
    console.error("Get messages error:", error)
    res.status(500).json({ error: "Failed to get messages" })
  }
})

// Send a message
router.post("/send", async (req, res) => {
  try {
    const { conversationId, recipientId, content } = req.body

    if (!recipientId || !content) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    let conversation

    // If conversationId provided, use it; otherwise create new conversation
    if (conversationId) {
      conversation = await Conversation.findById(conversationId)
    } else {
      // Check if conversation already exists between these users
      conversation = await Conversation.findOne({
        participants: { $all: [req.userId, recipientId] }
      })

      // Create new conversation if doesn't exist
      if (!conversation) {
        conversation = new Conversation({
          participants: [req.userId, recipientId],
          lastMessage: content,
          lastMessageTime: new Date()
        })
        await conversation.save()
      }
    }

    // Create message
    const message = new Message({
      conversationId: conversation._id,
      senderId: req.userId,
      recipientId,
      content,
      isRead: false
    })

    await message.save()

    // Update conversation
    conversation.lastMessage = content
    conversation.lastMessageTime = new Date()
    await conversation.save()

    // Populate sender/recipient info
    await message.populate('senderId', 'name email')
    await message.populate('recipientId', 'name email')

    res.status(201).json({ message: "Message sent", data: message })
  } catch (error) {
    console.error("Send message error:", error)
    res.status(500).json({ error: "Failed to send message" })
  }
})

// Mark messages as read
router.put("/mark-read/:conversationId", async (req, res) => {
  try {
    const result = await Message.updateMany(
      {
        conversationId: req.params.conversationId,
        recipientId: req.userId,
        isRead: false
      },
      {
        isRead: true
      }
    )

    res.json({ message: "Messages marked as read", count: result.modifiedCount })
  } catch (error) {
    console.error("Mark read error:", error)
    res.status(500).json({ error: "Failed to mark messages as read" })
  }
})

export default router
