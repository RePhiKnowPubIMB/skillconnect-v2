import mongoose from 'mongoose';

const userSettingsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  profile: {
    displayName: String,
    avatar: String,
    headline: String,
    bio: String,
    skills: [String],
    socialLinks: {
      linkedin: String,
      github: String,
      twitter: String,
      website: String
    }
  },
  notifications: {
    newMessage: {
      type: Boolean,
      default: true
    },
    newOrder: {
      type: Boolean,
      default: true
    },
    postReplies: {
      type: Boolean,
      default: false
    },
    announcements: {
      type: Boolean,
      default: true
    },
    emailDigest: {
      type: Boolean,
      default: false
    },
    marketingEmails: {
      type: Boolean,
      default: false
    }
  },
  privacy: {
    profileVisibility: {
      type: String,
      enum: ['public', 'connections', 'private'],
      default: 'public'
    },
    showEmail: {
      type: Boolean,
      default: false
    },
    allowMessages: {
      type: String,
      enum: ['everyone', 'connections', 'none'],
      default: 'everyone'
    }
  }
}, {
  timestamps: true
});

const UserSettings = mongoose.model('UserSettings', userSettingsSchema);

export default UserSettings;
