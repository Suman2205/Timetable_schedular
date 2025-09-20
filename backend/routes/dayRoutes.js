const express = require('express');
const router = express.Router();
const Day = require('../models/Day');

// Create
router.post('/', async (req, res) => {
  try {
    const newDay = await Day.create(req.body);
    res.status(201).json(newDay);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const days = await Day.find();
  res.json(days);
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const day = await Day.findById(req.params.id);
    if (!day) return res.status(404).json({ error: 'Not found' });
    res.json(day);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Day.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  await Day.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
