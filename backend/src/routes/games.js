const express = require('express');
const router = express.Router();

// Placeholder for game routes
router.get('/', (req, res) => {
  res.json({ message: 'Games endpoint' });
});

module.exports = router;