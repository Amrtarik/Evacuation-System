const express = require('express');
const router = express.Router();

const { isExpired, calculate } = require('../controller/calculate');

// Handle incoming GET requests to calculate
router.get('/', isExpired, calculate);
module.exports = router;
