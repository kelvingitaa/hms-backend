const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Login
router.post('/login', async (req,res)=>{
  const { username, password } = req.body;
  if(!username || !password) return res.status(400).json({message:'Username & password required'});
  
  try{
    const user = await User.findOne({ username });
    if(!user) return res.status(400).json({ message:'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if(!isMatch) return res.status(400).json({ message:'Invalid credentials' });

    // Sign JWT
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '1d' }
    );

    res.json({ token, user: { id: user._id, username: user.username, role: user.role } });
  } catch(err){ res.status(500).json({ message: err.message }); }
});

module.exports = router;
