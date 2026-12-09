const express = require('express');
const { getStats } = require('../controllers/grievanceController');
const router = express.Router();
router.get('/', getStats);
module.exports = router;
