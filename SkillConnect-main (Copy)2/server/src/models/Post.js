import mongoose from 'mongoose';

const reactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['like', 'love', 'insightful', 'care', 'sad'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const commentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['general', 'question', 'opportunity', 'achievement'],
    default: 'general'
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String
  },
  // For questions
  title: String,
  skills: [String],
  budget: String,
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  // For opportunities
  opportunityType: {
    type: String,
    enum: ['job', 'project', 'collaboration']
  },
  reactions: [reactionSchema],
  comments: [commentSchema],
  shareCount: {
    type: Number,
    default: 0
  },
  viewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes for better query performance
postSchema.index({ userId: 1, createdAt: -1 });
postSchema.index({ type: 1, createdAt: -1 });
postSchema.index({ skills: 1 });

const Post = mongoose.model('Post', postSchema);

export default Post;
