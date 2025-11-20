const express = require('express');
const router = express.Router();
const User = require('../models/user');
const auth = require('../middleware/auth');

// GET all users (admin only)
router.get('/', auth('admin'), async (req,res)=>{
  try{ const users = await User.find(); res.json(users); } 
  catch(err){ res.status(500).json({message:err.message}); }
});

// GET user by ID (admin only)
router.get('/:id', auth('admin'), async(req,res)=>{
  try{ const user = await User.findById(req.params.id); if(!user) return res.status(404).json({message:'Not found'}); res.json(user); }
  catch(err){ res.status(500).json({message:err.message}); }
});

// CREATE user (admin only)
router.post('/', auth('admin'), async(req,res)=>{
  const user = new User(req.body);
  try{ const newUser = await user.save(); res.status(201).json(newUser); } 
  catch(err){ res.status(400).json({message:err.message}); }
});

// UPDATE user (admin only)
router.put('/:id', auth('admin'), async(req,res)=>{
  try{ const updated = await User.findByIdAndUpdate(req.params.id, req.body,{new:true}); res.json(updated); }
  catch(err){ res.status(400).json({message:err.message}); }
});

// DELETE user (admin only)
router.delete('/:id', auth('admin'), async(req,res)=>{
  try{ await User.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); }
  catch(err){ res.status(500).json({message:err.message}); }
});

module.exports = router;
