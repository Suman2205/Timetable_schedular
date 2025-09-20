const express = require('express');
const router = express.Router();
const Unavailability = require('../models/Unavailability');

// Create
router.post('/', async (req, res) => {
  try {
    const newUnav = await Unavailability.create(req.body);
    res.status(201).json(newUnav);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const unavs = await Unavailability.find().populate('teacher');
  res.json(unavs);
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const unav = await Unavailability.findById(req.params.id).populate('teacher');
    if (!unav) return res.status(404).json({ error: 'Not found' });
    res.json(unav);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Unavailability.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  await Unavailability.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
