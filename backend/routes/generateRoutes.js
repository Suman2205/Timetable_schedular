const express = require('express');
const router = express.Router();
const { generateInputSet } = require('../services/inputSetGenerator');
const axios = require('axios');

router.post('/generate-timetable', async (req, res) => {
  try {
    // 1. Save input details if needed (handled by other routes)
    // 2. Generate input set
    const inputSet = await generateInputSet();

    // 3. Send inputSet to Python app (Flask API)
    const response = await axios.post('http://localhost:5000/generate', inputSet);
    const timetable = response.data;

    // 4. Optionally save timetable to DB
    // await TimetableOutput.create({ timetable, generatedAt: new Date() });

    res.json(timetable);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Timetable generation failed' });
  }
});

module.exports = router;
