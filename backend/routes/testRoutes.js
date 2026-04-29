const express = require('express');
const router = express.Router();
const testController = require('../controllers/testController');

// Define a GET route for /api/test
// It calls the getTestMessage function from the controller
router.get('/test', testController.getTestMessage);

module.exports = router;
