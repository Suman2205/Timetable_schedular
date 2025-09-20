const express = require('express');
const router = express.Router();
const LectureRequirement = require('../models/LectureRequirement');

// Create
router.post('/', async (req, res) => {
  try {
    const newReq = await LectureRequirement.create(req.body);
    res.status(201).json(newReq);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const reqs = await LectureRequirement.find().populate('subject');
  res.json(reqs);
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const reqItem = await LectureRequirement.findById(req.params.id).populate('subject');
    if (!reqItem) return res.status(404).json({ error: 'Not found' });
    res.json(reqItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await LectureRequirement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  await LectureRequirement.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
