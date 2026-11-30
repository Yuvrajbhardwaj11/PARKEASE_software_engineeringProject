const express=require('express');const Payment=require('../models/payment');const Reservation=require('../models/reservation');const {allowed}=require('../middleware/access');const {fail,validId,transaction}=require('../transaction');
const router=express.Router();
router.post('/',async(req,res)=>{
 const {reservationId,method}=req.body;
 if(!validId(reservationId)||!['card','wallet'].includes(method))return res.status(400).json({message:'Select a booking and payment method'});
 const result=await transaction(async(session)=>{
  const reservation=await Reservation.findById(reservationId).session(session);
  if(!reservation)fail(404,'Reservation not found');if(!allowed(req,reservation.user))fail(403,'This booking belongs to another account');
  if(reservation.status!=='pending')fail(409,'This booking is already '+reservation.status);
  // Prototype confirmation only. No real card or wallet charge occurs.
  const [payment]=await Payment.create([{reservation:reservationId,amount:0,method,status:'succeeded'}],{session});
  reservation.status='active';await reservation.save({session});return {payment,reservation};
 });res.status(201).json(result);
});
module.exports=router;
