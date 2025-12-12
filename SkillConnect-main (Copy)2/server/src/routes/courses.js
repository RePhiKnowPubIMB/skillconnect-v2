import express from 'express';
import Course from '../models/Course.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all published courses
router.get('/', async (req, res) => {
  try {
    const { category, level, search, sort } = req.query;
    
    const query = { status: 'published' };
    
    if (category && category !== 'All') {
      query.category = category;
    }
    
    if (level) {
      query.level = level;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    let sortQuery = {};
    if (sort === 'price-low') {
      sortQuery.price = 1;
    } else if (sort === 'price-high') {
      sortQuery.price = -1;
    } else if (sort === 'rating') {
      sortQuery.rating = -1;
    } else {
      sortQuery.createdAt = -1; // Default: newest first
    }
    
    const courses = await Course.find(query)
      .populate('teacher', 'name email')
      .sort(sortQuery);
    
    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// Get single course by ID
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('teacher', 'name email bio skills hourlyRate')
      .populate('reviews.user', 'name');
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.json(course);
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ error: 'Failed to fetch course' });
  }
});

// Create new course (teachers only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const courseData = {
      ...req.body,
      teacher: req.userId,
      teacherName: req.user?.name
    };
    
    const course = new Course(courseData);
    await course.save();
    
    res.status(201).json(course);
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ error: 'Failed to create course' });
  }
});

// Update course
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    // Check if user is the course owner
    if (course.teacher.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    
    Object.assign(course, req.body);
    await course.save();
    
    res.json(course);
  } catch (error) {
    console.error('Error updating course:', error);
    res.status(500).json({ error: 'Failed to update course' });
  }
});

// Delete course
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    if (course.teacher.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    
    await course.deleteOne();
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    console.error('Error deleting course:', error);
    res.status(500).json({ error: 'Failed to delete course' });
  }
});

// Enroll in a course
router.post('/:id/enroll', authMiddleware, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    if (course.enrolledStudents.includes(req.userId)) {
      return res.status(400).json({ error: 'Already enrolled in this course' });
    }
    
    course.enrolledStudents.push(req.userId);
    await course.save();
    
    res.json({ message: 'Successfully enrolled', course });
  } catch (error) {
    console.error('Error enrolling in course:', error);
    res.status(500).json({ error: 'Failed to enroll in course' });
  }
});

// Add review to course
router.post('/:id/reviews', authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    // Check if user is enrolled
    if (!course.enrolledStudents.includes(req.userId)) {
      return res.status(403).json({ error: 'Must be enrolled to review' });
    }
    
    // Check if user already reviewed
    const existingReview = course.reviews.find(
      r => r.user.toString() === req.userId
    );
    
    if (existingReview) {
      return res.status(400).json({ error: 'Already reviewed this course' });
    }
    
    course.reviews.push({
      user: req.userId,
      rating,
      comment
    });
    
    // Update average rating
    const totalRating = course.reviews.reduce((sum, r) => sum + r.rating, 0);
    course.rating = totalRating / course.reviews.length;
    
    await course.save();
    
    res.json({ message: 'Review added successfully', course });
  } catch (error) {
    console.error('Error adding review:', error);
    res.status(500).json({ error: 'Failed to add review' });
  }
});

// Get my courses (as teacher)
router.get('/my/teaching', authMiddleware, async (req, res) => {
  try {
    const courses = await Course.find({ teacher: req.userId })
      .sort({ createdAt: -1 });
    
    res.json(courses);
  } catch (error) {
    console.error('Error fetching my courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// Get my enrolled courses (as student)
router.get('/my/learning', authMiddleware, async (req, res) => {
  try {
    const courses = await Course.find({ enrolledStudents: req.userId })
      .populate('teacher', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(courses);
  } catch (error) {
    console.error('Error fetching enrolled courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

export default router;
