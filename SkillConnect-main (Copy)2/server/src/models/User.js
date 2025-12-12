import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['learner', 'teacher'],
    required: true
  },
  bio: String,
  phone: String,
  location: String,
  subjects: [String],
  // Teacher-specific fields
  headline: String,
  hourlyRate: Number,
  rating: {
    type: Number,
    default: 0
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  totalStudents: {
    type: Number,
    default: 0
  },
  skills: [String],
  education: [{
    degree: String,
    institution: String,
    year: Number
  }],
  experience: [{
    title: String,
    company: String,
    years: String
  }],
  // Learner-specific fields
  interests: [String],
  enrolledCourses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }]
}, {
  timestamps: true
})

export default mongoose.model('User', userSchema)
