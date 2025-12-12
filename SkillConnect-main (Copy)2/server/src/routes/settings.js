import { Router } from 'express';
import UserSettings from '../models/UserSettings.js';

const router = Router();

// Get user settings
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    let settings = await UserSettings.findOne({ userId });
    
    // Create default settings if none exist
    if (!settings) {
      settings = new UserSettings({
        userId,
        profile: {},
        notifications: {},
        privacy: {}
      });
      await settings.save();
    }
    
    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ message: 'Failed to fetch settings' });
  }
});

// Update profile settings
router.put('/:userId/profile', async (req, res) => {
  try {
    const { userId } = req.params;
    const { displayName, avatar, headline, bio, skills, socialLinks } = req.body;
    
    let settings = await UserSettings.findOne({ userId });
    
    if (!settings) {
      settings = new UserSettings({ userId });
    }
    
    if (displayName !== undefined) settings.profile.displayName = displayName;
    if (avatar !== undefined) settings.profile.avatar = avatar;
    if (headline !== undefined) settings.profile.headline = headline;
    if (bio !== undefined) settings.profile.bio = bio;
    if (skills !== undefined) settings.profile.skills = skills;
    if (socialLinks !== undefined) settings.profile.socialLinks = { ...settings.profile.socialLinks, ...socialLinks };
    
    await settings.save();
    
    res.json(settings);
  } catch (error) {
    console.error('Error updating profile settings:', error);
    res.status(500).json({ message: 'Failed to update profile settings' });
  }
});

// Update notification settings
router.put('/:userId/notifications', async (req, res) => {
  try {
    const { userId } = req.params;
    const notificationSettings = req.body;
    
    let settings = await UserSettings.findOne({ userId });
    
    if (!settings) {
      settings = new UserSettings({ userId });
    }
    
    settings.notifications = { ...settings.notifications, ...notificationSettings };
    
    await settings.save();
    
    res.json(settings);
  } catch (error) {
    console.error('Error updating notification settings:', error);
    res.status(500).json({ message: 'Failed to update notification settings' });
  }
});

// Update privacy settings
router.put('/:userId/privacy', async (req, res) => {
  try {
    const { userId } = req.params;
    const privacySettings = req.body;
    
    let settings = await UserSettings.findOne({ userId });
    
    if (!settings) {
      settings = new UserSettings({ userId });
    }
    
    settings.privacy = { ...settings.privacy, ...privacySettings };
    
    await settings.save();
    
    res.json(settings);
  } catch (error) {
    console.error('Error updating privacy settings:', error);
    res.status(500).json({ message: 'Failed to update privacy settings' });
  }
});

// Delete user settings
router.delete('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    await UserSettings.findOneAndDelete({ userId });
    
    res.json({ message: 'Settings deleted successfully' });
  } catch (error) {
    console.error('Error deleting settings:', error);
    res.status(500).json({ message: 'Failed to delete settings' });
  }
});

export default router;
