const User = require('../models/User');
const Student = require('../models/Students');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Route handler for student signup
exports.signupStudent = async (req, res) => {
    try {
        // --- ADDED LOGGING ---
        // This will show the exact data received by the server in your terminal.
        console.log("Received signup request with body:", req.body);

        const { email, password, studentName, parentName, phone, applyingForClass } = req.body;

        // Validate that all required fields are present
        if (!email || !password || !studentName || !parentName || !phone || !applyingForClass) {
            return res.status(400).json({ success: false, msg: 'Please provide all required fields.' });
        }

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ success: false, msg: 'User with this email already exists.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create the User document
        user = new User({
            email,
            password: hashedPassword,
            className: applyingForClass, // <-- FIX: Pass the class name to the User model
            role: 'student'
        });
        await user.save();

        // Create the associated Student profile document
        const student = new Student({
            user: user._id,
            studentName,
            parentName,
            phone,
            applyingForClass
        });
        await student.save();

        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.status(201).json({ success: true, token });
        });
    } catch (err) {
        // --- IMPROVED ERROR LOGGING ---
        // This will print the specific Mongoose error to your terminal.
        console.error("--- ERROR DURING STUDENT SIGNUP ---");
        console.error(err);
        console.error("-----------------------------------");
        res.status(500).json({ success: false, msg: 'An unexpected server error occurred.' });
    }
};

// Route handler for student login
exports.loginStudent = async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user || user.role !== 'student') return res.status(400).json({ success: false, msg: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ success: false, msg: 'Invalid credentials' });

        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.json({ success: true, token, user: payload.user });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ success: false, msg: 'Server error' });
    }
};

// Route handler to get student profile
exports.getStudentProfile = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user.id }).populate('user');
        if (!student) return res.status(404).json({ success: false, msg: 'Student profile not found' });
        res.json({ success: true, student });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ success: false, msg: 'Server error' });
    }
};

exports.getClassmates = async (req, res) => {
    try {
        const currentStudent = await Student.findOne({ user: req.user.id });
        if (!currentStudent) {
            return res.status(404).json({ success: false, msg: 'Current student profile not found.' });
        }

        const studentClass = currentStudent.applyingForClass;

        const classmates = await Student.find({
            applyingForClass: studentClass,
            user: { $ne: req.user.id }
        });

        res.json({ success: true, classmates });

    } catch (err) {
        console.error("Error fetching classmates:", err.message);
        res.status(500).json({ success: false, msg: 'Server error while fetching classmates.' });
    }
};