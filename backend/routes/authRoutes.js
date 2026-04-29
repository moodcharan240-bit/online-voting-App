const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);

// The 'protect' middleware ensures only users with a valid JWT can access this route
router.get('/me', protect, getMe);

module.exports = router;
