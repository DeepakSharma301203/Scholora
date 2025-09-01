const express = require('express');
const router = express.Router();
const { signupStudent, loginStudent, getStudentProfile, getClassmates } = require('../controllers/studentController');
const { protect, protectStudent } = require('../middleware/authMiddleware');

router.post('/signup', signupStudent);
router.post('/login', loginStudent);

// This route gets the logged-in student's own profile
router.get('/me', protect, protectStudent, getStudentProfile);

// NEW ROUTE: This route gets the classmates for the logged-in student
router.get('/classmates', protect, protectStudent, getClassmates);

module.exports = router;

