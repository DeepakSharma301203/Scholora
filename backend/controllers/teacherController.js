const User = require('../models/User');
const Teacher = require('../models/Teacher');
// FIX: Import the 'Student' model
const Student = require('../models/Students'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Signup logic for teachers
exports.signupTeacher = async (req, res) => {
    // FIX: Add 'subject' to the destructured variables
    const { fullName, email, password, subject } = req.body;

    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ success: false, message: 'User already exists.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // FIX: Provide the 'subject' from the form as the 'className' for the User model.
        user = new User({
            email,
            password: hashedPassword,
            role: 'teacher',
            className: subject // Added this required field
        });
        await user.save();

        const teacher = new Teacher({ user: user._id, fullName, subject });
        await teacher.save();

        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.status(201).json({ success: true, message: 'Teacher registered successfully!', token });
        });
    } catch (err) {
        console.error("--- ERROR DURING TEACHER SIGNUP ---");
        console.error(err);
        console.error("-----------------------------------");
        res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
    }
};

// Login logic for teachers
exports.loginTeacher = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || user.role !== 'teacher') {
            return res.status(400).json({ success: false, message: 'Invalid credentials.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid credentials.' });
        }

        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.json({ success: true, token, role: user.role });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
    }
};

// Get the logged-in teacher's profile
exports.getTeacherProfile = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ user: req.user.id }).populate('user', '-password');
        if (!teacher) {
            return res.status(404).json({ success: false, message: 'Teacher profile not found.' });
        }
        res.json({ success: true, data: teacher });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

//All teachers data
exports.getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find().populate('user', 'email'); // Get all teachers and include their email
        res.json({ success: true, teachers });
    } catch (err) {
        console.error("Error fetching all teachers:", err.message);
        res.status(500).json({ success: false, message: 'Server error while fetching faculty.' });
    }
};

// NEW: Get a list of all unique class names
exports.getAllClasses = async (req, res) => {
    try {
        // This was failing because the 'Student' model was not imported
        const classes = await Student.distinct('applyingForClass');
        classes.sort((a, b) => parseInt(a.split(' ')[1]) - parseInt(b.split(' ')[1]));
        res.json({ success: true, classes });
    } catch (err) {
        console.error("Error fetching class list:", err.message);
        res.status(500).json({ success: false, msg: "Server error while fetching classes." });
    }
};

// NEW: Get all students for a specific class
exports.getStudentsByClass = async (req, res) => {
    try {
        const { className } = req.params;
        const decodedClassName = decodeURIComponent(className);
        // This was also failing because the 'Student' model was not imported
        const students = await Student.find({ applyingForClass: decodedClassName });
        res.json({ success: true, students });
    } catch (err) {
        console.error("Error fetching students by class:", err.message);
        res.status(500).json({ success: false, msg: "Server error while fetching students." });
    }
};