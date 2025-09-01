const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
    // 1. Get the Authorization header
    const authHeader = req.header('Authorization');

    // 2. Check if the header exists and starts with "Bearer "
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'No token, authorization denied.' });
    }

    // 3. Verify the token
    try {
        // Get the token from the "Bearer <token>" string
        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: 'Token is not valid.' });
    }
};

exports.protectStudent = (req, res, next) => {
    // The 'protect' middleware is called first by the route itself, not from here.
    // This middleware just checks the role after the user is authenticated.
    if (req.user && req.user.role === 'student') {
        next();
    } else {
        res.status(403).json({ success: false, message: 'Access denied: Not a student.' });
    }
};

exports.protectTeacher = (req, res, next) => {
    // This middleware checks the role after the user is authenticated.
    if (req.user && req.user.role === 'teacher') {
        next();
    } else {
        res.status(403).json({ success: false, message: 'Access denied: Not a teacher.' });
    }
};

