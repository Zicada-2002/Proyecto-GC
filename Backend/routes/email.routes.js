const express = require('express');
const router = express.Router();
const emailController = require('../controllers/email.controller');

router.post('/welcome', emailController.sendWelcomeEmail);

module.exports = router;