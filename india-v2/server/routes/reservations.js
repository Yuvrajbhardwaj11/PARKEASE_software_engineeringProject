const express=require('express');const Reservation=require('../models/reservation');const Facility=require('../models/facility');const Vehicle=require('../models/vehicle');const {allowed}=require('../middleware/access');const {fail,validId,transaction}=require('../transaction');
const router=express.Router();
router.post('/',async(req,res)=>{
 const user=req.body.user||req.user?.userId;const {vehicle,facility}=req.body;
 if(![user,vehicle,facility].every(validId))return res.status(400).json({message:'user, vehicle, and facility are required'});
 if(!allowed(req,user))return res.status(403).json({message:'You can only book for your own account'});
 const car=await Vehicle.findById(vehicle);if(!car || String(car.owner)!==String(user))return res.status(403).json({message:'Select a vehicle from your account'});
 const reservation=await transaction(async(session)=>{
  const f=await Facility.findOneAndUpdate({_id:facility,availableSlots:{$gt:0},isActive:{$ne:false},maintenanceMode:{$ne:true},deletedAt:null},{$inc:{availableSlots:-1}},{new:true,session});
  if(!f)fail(409,'No capacity available at this facility');
  const [r]=await Reservation.create([{user,vehicle,facility,status:'pending',ratePerHourAtBooking:f.ratePerHour,estimatedHours:[1,2,4,8].includes(Number(req.body.estimatedHours))?Number(req.body.estimatedHours):2}],{session});return r;
 });
 res.status(201).json(reservation);
});
router.post('/:id/cancel',async(req,res)=>{
 if(!validId(req.params.id))return res.status(400).json({message:'Invalid booking'});
 const result=await transaction(async(session)=>{
  const r=await Reservation.findById(req.params.id).session(session);if(!r)fail(404,'Booking not found');if(!allowed(req,r.user))fail(403,'This booking belongs to another account');
  if(r.status!=='pending')fail(409,'Only an unpaid booking can be cancelled');
  r.status='cancelled';await r.save({session});await Facility.updateOne({_id:r.facility},{$inc:{availableSlots:1}},{session});return r;
 });res.json(result);
});
module.exports=router;
