const User = require('../models/User');

const Student = require('../models/Student');
const Teacher = require('../models/Teacher');

/**
 * @desc    Get the role of the currently logged-in user
 * @route   GET /api/users/me
 * @access  Private
 */
exports.getCurrentUser = async (req, res) => {
    try {
        // The user's ID is attached to the request object by the 'protect' middleware.
        const userId = req.user.id;

        // Find the user in the database just to get their role.
        const user = await User.findById(userId).select('role');
        res.json({
            success: true,
            role: user.role,
        });

    } catch (err) {
        console.error("--- ERROR FETCHING CURRENT USER ROLE ---");
        console.error(err.message);
        console.error("--------------------------------------");
        res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
    }
};