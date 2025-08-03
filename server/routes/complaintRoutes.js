const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const authMiddleware = require('../middleware/authMiddleware');

// Submit a complaint (User)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const newComplaint = new Complaint({
      ...req.body,
      user: req.user.id,
    });
    const saved = await newComplaint.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ msg: 'Error submitting complaint' });
  }
});

// Get my complaints (User)
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user.id });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching complaints' });
  }
});

// Admin: Get all complaints with filters
router.get('/admin', authMiddleware, async (req, res) => {
  try {
    // Optional filters
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const complaints = await Complaint.find(filter).populate('user', 'username email');
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching all complaints' });
  }
});

// Admin: Update complaint status
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status, assignedTo } = req.body;

    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, assignedTo },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: 'Error updating status' });
  }
});

module.exports = router;
