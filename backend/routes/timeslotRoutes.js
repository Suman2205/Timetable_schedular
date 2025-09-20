const express = require('express');
const router = express.Router();
const TimeSlot = require('../models/TimeSlot');

// Create
router.post('/', async (req, res) => {
  try {
    const newSlot = await TimeSlot.create(req.body);
    res.status(201).json(newSlot);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const slots = await TimeSlot.find();
  res.json(slots);
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const slot = await TimeSlot.findById(req.params.id);
    if (!slot) return res.status(404).json({ error: 'Not found' });
    res.json(slot);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await TimeSlot.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  await TimeSlot.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
