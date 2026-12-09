const express = require('express');
const grievance = require('../controllers/grievanceController');
const router = express.Router();
router.get('/', grievance.getAll);
router.post('/', grievance.create);
router.patch('/:id/status', grievance.updateStatus);
router.delete('/:id', grievance.remove);
module.exports = router;
