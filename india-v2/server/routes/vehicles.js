const express=require('express');const Vehicle=require('../models/vehicle');const {allowed}=require('../middleware/access');
const router=express.Router();
router.post('/',async(req,res)=>{
 const owner=req.body.owner||req.user?.userId;
 const plateNumber=typeof req.body.plateNumber==='string'?req.body.plateNumber.trim().toUpperCase():'';
 if(!owner || !plateNumber || plateNumber.length>24 || !/^[A-Z0-9 -]+$/.test(plateNumber))return res.status(400).json({message:'Enter a valid vehicle registration number'});
 if(!allowed(req,owner))return res.status(403).json({message:'You can only add vehicles to your own account'});
 if(await Vehicle.exists({owner,plateNumber}))return res.status(409).json({message:'This vehicle is already in your account'});
 const vehicle=await Vehicle.create({owner,plateNumber,type:['car','motorcycle','van','sedan','suv','hatchback'].includes(req.body.type)?req.body.type:'car',make:typeof req.body.make==='string'?req.body.make.trim().slice(0,60):'',model:typeof req.body.model==='string'?req.body.model.trim().slice(0,60):'',isEV:req.body.isEV===true});
 res.status(201).json(vehicle);
});
module.exports=router;
