import { Router } from 'express';
import Post from '../models/Post.js';
import User from '../models/User.js';

const router = Router();

// Get all posts (community feed)
router.get('/', async (req, res) => {
  try {
    const { type, skip = 0, limit = 20 } = req.query;
    
    const query = type && type !== 'all' ? { type } : {};
    
    const posts = await Post.find(query)
      .populate('userId', 'name avatar role')
      .sort({ createdAt: -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit));
    
    res.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ message: 'Failed to fetch posts' });
  }
});

// Get posts by user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const posts = await Post.find({ userId })
      .populate('userId', 'name avatar role')
      .sort({ createdAt: -1 });
    
    res.json(posts);
  } catch (error) {
    console.error('Error fetching user posts:', error);
    res.status(500).json({ message: 'Failed to fetch user posts' });
  }
});

// Create a new post
router.post('/', async (req, res) => {
  try {
    const { userId, type, content, imageUrl, title, skills, budget, level, opportunityType } = req.body;
    
    if (!userId || !content) {
      return res.status(400).json({ message: 'userId and content are required' });
    }
    
    const post = new Post({
      userId,
      type: type || 'general',
      content,
      imageUrl,
      title,
      skills,
      budget,
      level,
      opportunityType,
      reactions: [],
      comments: []
    });
    
    await post.save();
    await post.populate('userId', 'name avatar role');
    
    res.status(201).json(post);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: 'Failed to create post' });
  }
});

// Add reaction to post
router.post('/:postId/reactions', async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId, type } = req.body;
    
    if (!userId || !type) {
      return res.status(400).json({ message: 'userId and type are required' });
    }
    
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    // Remove existing reaction from this user
    post.reactions = post.reactions.filter(r => r.userId.toString() !== userId);
    
    // Add new reaction
    post.reactions.push({ userId, type });
    
    await post.save();
    await post.populate('userId', 'name avatar role');
    
    res.json(post);
  } catch (error) {
    console.error('Error adding reaction:', error);
    res.status(500).json({ message: 'Failed to add reaction' });
  }
});

// Remove reaction from post
router.delete('/:postId/reactions/:userId', async (req, res) => {
  try {
    const { postId, userId } = req.params;
    
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    post.reactions = post.reactions.filter(r => r.userId.toString() !== userId);
    
    await post.save();
    await post.populate('userId', 'name avatar role');
    
    res.json(post);
  } catch (error) {
    console.error('Error removing reaction:', error);
    res.status(500).json({ message: 'Failed to remove reaction' });
  }
});

// Add comment to post
router.post('/:postId/comments', async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId, content } = req.body;
    
    if (!userId || !content) {
      return res.status(400).json({ message: 'userId and content are required' });
    }
    
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    post.comments.push({ userId, content });
    
    await post.save();
    await post.populate('userId', 'name avatar role');
    
    res.json(post);
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ message: 'Failed to add comment' });
  }
});

// Increment share count
router.post('/:postId/share', async (req, res) => {
  try {
    const { postId } = req.params;
    
    const post = await Post.findByIdAndUpdate(
      postId,
      { $inc: { shareCount: 1 } },
      { new: true }
    ).populate('userId', 'name avatar role');
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Error incrementing share count:', error);
    res.status(500).json({ message: 'Failed to share post' });
  }
});

// Increment view count
router.post('/:postId/view', async (req, res) => {
  try {
    const { postId } = req.params;
    
    const post = await Post.findByIdAndUpdate(
      postId,
      { $inc: { viewCount: 1 } },
      { new: true }
    ).populate('userId', 'name avatar role');
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Error incrementing view count:', error);
    res.status(500).json({ message: 'Failed to increment view' });
  }
});

// Delete post
router.delete('/:postId', async (req, res) => {
  try {
    const { postId } = req.params;
    
    const post = await Post.findByIdAndDelete(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ message: 'Failed to delete post' });
  }
});

export default router;
