const router = require('express').Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

router.post('/register', async (req,res) => {
  try {
    const { email,password,role } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ message:'Email exists' });
    const user = new User({ email,password,role });
    await user.save();
    res.json({ message:'Registered', user:user.toJSON() });
  } catch(e){ res.status(500).json({ error:e.message }); }
});

router.post('/login', async (req,res) => {
  try {
    const { email,password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !await user.comparePassword(password)) {
      return res.status(401).json({ message:'Invalid creds' });
    }
    user.lastLogin = new Date();
    await user.save();
    const token = jwt.sign({ id:user._id }, process.env.JWT_SECRET, { expiresIn:'7d' });
    res.json({ token, user:user.toJSON() });
  } catch(e){ res.status(500).json({ error:e.message }); }
});

module.exports = router;
