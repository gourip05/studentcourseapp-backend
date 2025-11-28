const express = require('express');
const router = express.Router();
const Course = require('../models/course');

// Get all courses
router.get('/', async (req, res) => {
  const courses = await Course.find().populate('students');
  res.json(courses);
});

// Add course
router.post('/', async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

module.exports = router;
