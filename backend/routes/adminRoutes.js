const express = require('express');
const router = express.Router();
const { addCandidate, deleteCandidate, resetElection } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// All routes here are protected and require admin privileges
router.post('/candidates', protect, admin, addCandidate);
router.delete('/candidates/:id', protect, admin, deleteCandidate);
router.post('/reset', protect, admin, resetElection);

module.exports = router;
