const express = require('express');
const router = express.Router();
const Prescription = require('../models/prescription');

router.get('/', async(req,res)=>{ try{ res.json(await Prescription.find()); } catch(err){ res.status(500).json({message:err.message}); } });
router.get('/:id', async(req,res)=>{ try{ const item = await Prescription.findById(req.params.id); if(!item) return res.status(404).json({message:'Not found'}); res.json(item); } catch(err){ res.status(500).json({message:err.message}); } });
router.post('/', async(req,res)=>{ const doc = new Prescription(req.body); try{ const newDoc = await doc.save(); res.status(201).json(newDoc); } catch(err){ res.status(400).json({message:err.message}); } });
router.put('/:id', async(req,res)=>{ try{ const updated = await Prescription.findByIdAndUpdate(req.params.id, req.body,{new:true}); res.json(updated); } catch(err){ res.status(400).json({message:err.message}); }});
router.delete('/:id', async(req,res)=>{ try{ await Prescription.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); } catch(err){ res.status(500).json({message:err.message}); }});

module.exports = router;
