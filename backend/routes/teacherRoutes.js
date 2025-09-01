const express = require('express');
const router = express.Router();

// FIX: Import the missing controller functions 'getAllClasses' and 'getStudentsByClass'
const { 
    signupTeacher, 
    loginTeacher, 
    getTeacherProfile, 
    getAllTeachers,
    getAllClasses, // Added this
    getStudentsByClass // Added this
} = require('../controllers/teacherController');

const { protect, protectTeacher } = require('../middleware/authMiddleware');

router.post('/signup', signupTeacher);
router.post('/login', loginTeacher);

// This route gets the logged-in teacher's own profile
router.get('/me', protect, protectTeacher, getTeacherProfile);

// This route gets all teachers for the faculty page
router.get('/', protect, getAllTeachers);

// These are your two new routes, now with imported controller functions
router.get('/classes', protect, protectTeacher, getAllClasses);
router.get('/classes/:className', protect, protectTeacher, getStudentsByClass);

module.exports = router;
