const express = require('express');
const router = express.Router();
const isAdmin = require('../middleware/isAdmin');

router.get('/dashboard-data', isAdmin, async (req, res) => {
  // Example response
  res.json({ msg: 'Welcome to the Admin Dashboard', admin: req.user.username });
});

module.exports = router;
