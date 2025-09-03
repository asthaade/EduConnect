const Teacher = require('../models/Teacher');
const User = require('../models/User');

exports.getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find().populate('user', ['firstName', 'lastName', 'email']);
        res.json(teachers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        const teacher = await Teacher.findOne({ user: req.user.id });

        if (!user || !teacher) {
            return res.status(404).json({ msg: 'Profile not found' });
        }

        res.json({ user, teacher });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};