const express=require('express');
const Vehicle=require('../models/vehicle');
const Reservation=require('../models/reservation');
const Session=require('../models/session');
const User=require('../models/user');const router=express.Router();
router.get('/overview',async(req,res)=>{
 if(!req.user?.userId)return res.status(401).json({message:'Please sign in to view your account'});
 const id=req.user.userId;
 const [vehicles,reservations]=await Promise.all([Vehicle.find({owner:id}).sort({createdAt:-1}).limit(100),Reservation.find({user:id}).sort({createdAt:-1}).limit(100).populate('facility').populate('vehicle')]);
 const sessions=await Session.find({reservation:{$in:reservations.map(r=>r._id)}}).sort({entryTime:-1}).populate('facility').populate('slot');
 const user=await User.findById(id).select('walletBalance');res.json({vehicles,reservations,sessions,walletBalance:user?.walletBalance||0});
});
router.post('/wallet/topup',async(req,res)=>{const amount=Number(req.body.amount);if(![20,50,100,500].includes(amount))return res.status(400).json({message:'Choose a listed demo credit amount'});const user=await User.findByIdAndUpdate(req.user.userId,{$inc:{walletBalance:amount}},{returnDocument:'after'}).select('walletBalance');if(!user)return res.status(404).json({message:'Account not found'});res.json({walletBalance:user.walletBalance,simulated:true});});
module.exports=router;
