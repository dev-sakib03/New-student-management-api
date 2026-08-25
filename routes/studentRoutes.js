const express = require('express');
const { createStudent, getAllStudents, getSingleStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const protect = require('../middlewares/authMiddleware');
const router = express.Router();

// All student routes are protected
router.post('/', protect, createStudent);
router.get('/', protect, getAllStudents);
router.get('/:id', protect, getSingleStudent);
router.put('/:id', protect, updateStudent);
router.delete('/:id', protect, deleteStudent);

module.exports = router;