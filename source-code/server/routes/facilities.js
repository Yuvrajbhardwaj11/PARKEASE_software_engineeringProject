const express=require('express');const Facility=require('../models/facility');const Slot=require('../models/slot');const cities=require('../india');const router=express.Router();
router.get('/',async(req,res)=>{
 const filter={isActive:true,deletedAt:null,maintenanceMode:{$ne:true}};const {city,evOnly,lat,lng}=req.query;
 if(city){if(!cities.some(c=>c.name===city))return res.status(400).json({message:'Select a supported city'});filter.city=city;}
 if(evOnly==='true')filter.hasEV=true;
 let list=(await Facility.find(filter).sort({createdAt:-1}).lean()).map(({owner,...f})=>f);
 if(lat!==undefined||lng!==undefined){const a=Number(lat),b=Number(lng);if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>90||Math.abs(b)>180)return res.status(400).json({message:'Invalid location'});const rad=n=>n*Math.PI/180;list=list.map(f=>{const dlat=rad(f.latitude-a),dlng=rad(f.longitude-b);const h=Math.sin(dlat/2)**2+Math.cos(rad(a))*Math.cos(rad(f.latitude))*Math.sin(dlng/2)**2;return {...f,distanceKm:Math.round(6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))*100)/100};}).sort((a,b)=>a.distanceKm-b.distanceKm);}
 res.json(list);
});
router.get('/:id/slots',async(req,res)=>{const f=await Facility.findOne({_id:req.params.id,isActive:true,deletedAt:null});if(!f)return res.status(404).json({message:'Facility unavailable'});res.json(await Slot.find({facility:f._id}).sort({floor:1,distanceFromEntrance:1}).select('floor slotNumber isEV isOccupied distanceFromEntrance'));});
router.get('/:id',async(req,res)=>{const f=await Facility.findOne({_id:req.params.id,isActive:true,deletedAt:null}).select('-owner');if(!f)return res.status(404).json({message:'Facility unavailable'});res.json(f);});
module.exports=router;
