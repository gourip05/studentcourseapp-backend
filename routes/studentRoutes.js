const express = require('express');
const router = express.Router();
const Student = require('../models/student');
const Course = require('../models/course');

// Get all students
router.get('/', async (req, res) => {
  const students = await Student.find().populate('courses');
  res.json(students);
});

// Add student
router.post('/', async (req, res) => {
  const student = await Student.create(req.body);
  res.json(student);
});

// Register course to student
router.post('/:id/register-course/:courseId', async (req, res) => {
  const student = await Student.findById(req.params.id);
  const course = await Course.findById(req.params.courseId);

  if(!student || !course) return res.status(404).json({ message: 'Student or Course not found' });

  student.courses.push(course._id);
  course.students.push(student._id);

  await student.save();
  await course.save();

  res.json({ message: 'Course registered to student', student, course });
});

module.exports = router;
