const express = require('express');
const router = express.Router();

// Payment routes
const { qrisUrl, danaBase, gopayBase, pulsaBases } = require('../utils/depositConfig');

function randomSuffix() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

router.post('/deposit', (req, res) => {
  const { method } = req.body; // 'qris','dana','gopay','pulsa'
  let detail = {};

  switch (method) {
    case 'qris':
      detail = { type: 'qris', url: qrisUrl };
      break;
    case 'dana':
      detail = { type: 'dana', number: danaBase + randomSuffix() };
      break;
    case 'gopay':
      detail = { type: 'gopay', number: gopayBase + randomSuffix() };
      break;
    case 'pulsa':
      const base = pulsaBases[Math.floor(Math.random() * pulsaBases.length)];
      detail = { type: 'pulsa', number: base + randomSuffix() };
      break;
    default:
      return res.status(400).json({ error: 'Invalid deposit method' });
  }

  res.json({ message: 'Deposit details generated', detail });
});

router.post('/withdraw', (req, res) => {
  res.json({ message: 'Withdraw endpoint - Payment Gateway Integration Needed' });
});

module.exports = router;