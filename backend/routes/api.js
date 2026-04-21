const express = require('express');
const router = express.Router();
const { getProjects } = require('../controllers/projectController');
const { submitMessage } = require('../controllers/contactController');

// Project Routes
router.get('/projects', getProjects);

// Contact Routes
router.post('/contact', submitMessage);

module.exports = router;
