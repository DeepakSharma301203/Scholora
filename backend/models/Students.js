const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    // Link to the main User model
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    studentName: { type: String, required: true },
    parentName: { type: String, required: true },
    phone: { type: String, required: true },
    applyingForClass: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
