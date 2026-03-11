const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { pool } = require('../utils/database');

// get authenticated user's profile
router.get('/profile', authenticate, async (req, res) => {
  try {
    const user = await pool.query('SELECT id, username, email, referral_code, phone, bank_account, e_wallet FROM users WHERE id = $1', [req.userId]);
    res.json({ user: user.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;