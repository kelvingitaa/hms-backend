const express = require('express');
const router = express.Router();
const Consultation = require('../models/consultation');
const auth = require('../middleware/auth');

// GET all (admin + doctor)
router.get('/', auth(['admin','doctor']), async (req,res)=>{
  try{ const data = await Consultation.find(); res.json(data); } 
  catch(err){ res.status(500).json({message:err.message}); }
});

// GET by ID
router.get('/:id', auth(['admin','doctor']), async(req,res)=>{
  try{ const doc = await Consultation.findById(req.params.id); if(!doc) return res.status(404).json({message:'Not found'}); res.json(doc); }
  catch(err){ res.status(500).json({message:err.message}); }
});

// CREATE (doctor)
router.post('/', auth('doctor'), async(req,res)=>{
  const doc = new Consultation(req.body);
  try{ const newDoc = await doc.save(); res.status(201).json(newDoc); } 
  catch(err){ res.status(400).json({message:err.message}); }
});

// UPDATE (doctor)
router.put('/:id', auth('doctor'), async(req,res)=>{
  try{ const updated = await Consultation.findByIdAndUpdate(req.params.id, req.body,{new:true}); res.json(updated); } 
  catch(err){ res.status(400).json({message:err.message}); }
});

// DELETE (admin)
router.delete('/:id', auth('admin'), async(req,res)=>{
  try{ await Consultation.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); } 
  catch(err){ res.status(500).json({message:err.message}); }
});

module.exports = router;
