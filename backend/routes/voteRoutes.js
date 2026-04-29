const express = require('express');
const router = express.Router();
const { castVote, getResults, requestOTP } = require('../controllers/voteController');
const { protect } = require('../middleware/authMiddleware');

// Route to request OTP
router.post('/request-otp', protect, requestOTP);

// Route to cast a vote - protected by auth middleware
router.post('/', protect, castVote);

// Route to get results - could be public or protected. Leaving public for now.
router.get('/results', getResults);

module.exports = router;
