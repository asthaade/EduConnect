const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getAllTeachers, getMyProfile } = require('../controllers/teacherController');

router.get('/', auth, getAllTeachers);
router.get('/me', auth, getMyProfile);

module.exports = router;