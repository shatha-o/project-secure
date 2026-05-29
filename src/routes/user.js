const express = require('express');
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// User route - any logged in user
router.get('/profile', verifyToken, (req, res) => {
  res.json({ message: 'Welcome user!', user: req.user });
});

// Admin route - only admin
router.get('/admin', verifyToken, verifyAdmin, (req, res) => {
  res.json({ message: 'Welcome Admin!', user: req.user });
});

module.exports = router;