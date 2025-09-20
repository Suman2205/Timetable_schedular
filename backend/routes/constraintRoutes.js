const express = require('express');
const router = express.Router();
const Constraint = require('../models/Constraint');

// Create
router.post('/', async (req, res) => {
  try {
    const newConstraint = await Constraint.create(req.body);
    res.status(201).json(newConstraint);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const constraints = await Constraint.find();
  res.json(constraints);
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const constr = await Constraint.findById(req.params.id);
    if (!constr) return res.status(404).json({ error: 'Not found' });
    res.json(constr);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Constraint.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  await Constraint.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
