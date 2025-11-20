const express = require('express');
const router = express.Router();
const PharmacyInventory = require('../models/pharmacyInventory');

router.get('/', async(req,res)=>{ try{ res.json(await PharmacyInventory.find()); } catch(err){ res.status(500).json({message:err.message}); } });
router.get('/:id', async(req,res)=>{ try{ const item = await PharmacyInventory.findById(req.params.id); if(!item) return res.status(404).json({message:'Not found'}); res.json(item); } catch(err){ res.status(500).json({message:err.message}); } });
router.post('/', async(req,res)=>{ const doc = new PharmacyInventory(req.body); try{ const newDoc = await doc.save(); res.status(201).json(newDoc); } catch(err){ res.status(400).json({message:err.message}); } });
router.put('/:id', async(req,res)=>{ try{ const updated = await PharmacyInventory.findByIdAndUpdate(req.params.id, req.body,{new:true}); res.json(updated); } catch(err){ res.status(400).json({message:err.message}); }});
router.delete('/:id', async(req,res)=>{ try{ await PharmacyInventory.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); } catch(err){ res.status(500).json({message:err.message}); }});

module.exports = router;
