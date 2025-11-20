const express = require('express');
const router = express.Router();
const Appointment = require('../models/appointment');
const auth = require('../middleware/auth');

// GET all (admin + doctor)
router.get('/', auth(['admin','doctor']), async (req,res)=>{
  try{ const data = await Appointment.find(); res.json(data); } 
  catch(err){ res.status(500).json({message:err.message}); }
});

// GET by ID (admin + doctor)
router.get('/:id', auth(['admin','doctor']), async(req,res)=>{
  try{ const appt = await Appointment.findById(req.params.id); if(!appt) return res.status(404).json({message:'Not found'}); res.json(appt); }
  catch(err){ res.status(500).json({message:err.message}); }
});

// CREATE (doctor only)
router.post('/', auth('doctor'), async(req,res)=>{
  const doc = new Appointment(req.body);
  try{ const newDoc = await doc.save(); res.status(201).json(newDoc); }
  catch(err){ res.status(400).json({message:err.message}); }
});

// UPDATE (doctor only)
router.put('/:id', auth('doctor'), async(req,res)=>{
  try{ const updated = await Appointment.findByIdAndUpdate(req.params.id, req.body,{new:true}); res.json(updated); }
  catch(err){ res.status(400).json({message:err.message}); }
});

// DELETE (admin only)
router.delete('/:id', auth('admin'), async(req,res)=>{
  try{ await Appointment.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); }
  catch(err){ res.status(500).json({message:err.message}); }
});

module.exports = router;
