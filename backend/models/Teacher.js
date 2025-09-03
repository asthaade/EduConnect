const mongoose = require('mongoose');

const TeacherSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    universityName: { type: String, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    yearJoined: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Teacher', TeacherSchema);