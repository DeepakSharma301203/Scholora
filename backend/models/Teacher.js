const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    // Link to the main User model
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    fullName: { type: String, required: true },
    subject: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Teacher', teacherSchema);
