import { Router } from "express"
import { authMiddleware } from "../middleware/auth.js"
import User from "../models/User.js"

const router = Router()

// Get current user profile
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password")
    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }
    res.json(user)
  } catch (error) {
    console.error("Get profile error:", error)
    res.status(500).json({ error: "Failed to get profile" })
  }
})

// Update user profile
router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const { name, bio, phone, location, subjects, headline, hourlyRate, skills, education, experience, interests } = req.body
    
    const updateData = {}
    if (name) updateData.name = name
    if (bio) updateData.bio = bio
    if (phone) updateData.phone = phone
    if (location) updateData.location = location
    if (subjects) updateData.subjects = subjects
    if (headline) updateData.headline = headline
    if (hourlyRate) updateData.hourlyRate = hourlyRate
    if (skills) updateData.skills = skills
    if (education) updateData.education = education
    if (experience) updateData.experience = experience
    if (interests) updateData.interests = interests

    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true }
    ).select("-password")

    res.json({ message: "Profile updated", user })
  } catch (error) {
    console.error("Update profile error:", error)
    res.status(500).json({ error: "Failed to update profile" })
  }
})

// Get all teachers
router.get("/teachers", async (req, res) => {
  try {
    const teachers = await User.find({ role: "teacher" }).select("-password")
    
    // Transform to include teacherProfile structure
    const transformedTeachers = teachers.map(teacher => ({
      ...teacher.toObject(),
      teacherProfile: {
        title: teacher.headline || 'Professional Mentor',
        bio: teacher.bio || 'Experienced professional ready to help you grow.',
        skills: teacher.skills || [],
        rating: teacher.rating || 5.0,
        totalReviews: teacher.totalReviews || 0,
        hourlyRate: teacher.hourlyRate || 50,
        category: teacher.subjects?.[0] || 'Other',
        education: teacher.education || [],
        experience: teacher.experience || []
      }
    }))
    
    res.json(transformedTeachers)
  } catch (error) {
    console.error("Get teachers error:", error)
    res.status(500).json({ error: "Failed to get teachers" })
  }
})

// Get specific teacher
router.get("/teachers/:id", async (req, res) => {
  try {
    const teacher = await User.findOne({ _id: req.params.id, role: "teacher" }).select("-password")
    if (!teacher) {
      return res.status(404).json({ error: "Teacher not found" })
    }
    res.json(teacher)
  } catch (error) {
    console.error("Get teacher error:", error)
    res.status(500).json({ error: "Failed to get teacher" })
  }
})

// Get user's students (for teachers)
router.get("/my-students", authMiddleware, async (req, res) => {
  try {
    // This will be populated from Session data in a real implementation
    // For now, return empty array
    res.json([])
  } catch (error) {
    console.error("Get students error:", error)
    res.status(500).json({ error: "Failed to get students" })
  }
})

export default router
