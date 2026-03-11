const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../utils/database');
const { getRedisClient } = require('../utils/redis');

const generateReferralCode = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

const register = async (req, res) => {
  const { username, email, password, referralCode, phone, bankAccount, eWallet } = req.body;

  try {
    // Check if user exists by email or phone
    const userExists = await pool.query('SELECT * FROM users WHERE email = $1 OR phone = $2', [email, phone]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Generate referral code
    const userReferralCode = generateReferralCode();

    // Create user
    const newUser = await pool.query(
      'INSERT INTO users (username, email, password, referral_code, referred_by, phone, bank_account, e_wallet) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [username, email, hashedPassword, userReferralCode, referralCode, phone, bankAccount, eWallet]
    );

    // Generate JWT
    const token = jwt.sign({ userId: newUser.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ token, user: { id: newUser.rows[0].id, username, email, referralCode: userReferralCode } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (user.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.rows[0].password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: user.rows[0].id, username: user.rows[0].username, email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { register, login };