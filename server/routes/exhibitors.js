const express = require('express');
const router = express.Router();
const Exhibitor = require('../models/Exhibitor');

// POST: Add new exhibitor
router.post('/', async (req, res) => {
  try {
    const newExhibitor = new Exhibitor({
      company: req.body.company,
      owner: req.body.owner,
      email: req.body.email,
      phone: req.body.phone,
      category: req.body.category,
      boothSize: req.body.boothSize,
      payment: req.body.payment || 'unpaid',
      status: 'pending'
    });

    const savedExhibitor = await newExhibitor.save();
    res.status(201).json(savedExhibitor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;