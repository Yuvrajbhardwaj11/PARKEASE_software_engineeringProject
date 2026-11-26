const express=require('express');const Session=require('../models/session');const Reservation=require('../models/reservation');const Slot=require('../models/slot');const Facility=require('../models/facility');const {allowed}=require('../middleware/access');const {fail,validId,transaction}=require('../transaction');
const router=express.Router();
async function getOwned(req,id,txn){
 if(!validId(id))fail(400,'Invalid parking session');
 let query=Session.findById(id);if(txn)query=query.session(txn);const s=await query;if(!s)fail(404,'Session not found');
 let rq=Reservation.findById(s.reservation);if(txn)rq=rq.session(txn);const r=await rq;
 if(!r || !allowed(req,r.user))fail(403,'This parking session belongs to another account');return s;
}
router.post('/entry',async(req,res)=>{
 const {reservationId,facilityId,preferEV}=req.body;
 if(!validId(reservationId)||!validId(facilityId))return res.status(400).json({message:'reservationId and facilityId are required'});
 const result=await transaction(async(session)=>{
  const r=await Reservation.findById(reservationId).session(session);if(!r)fail(404,'Reservation not found');
  if(!allowed(req,r.user))fail(403,'This booking belongs to another account');
  if(String(r.facility)!==facilityId)fail(409,'The booking is for a different facility');
  if(r.status!=='active')fail(409,'Complete booking confirmation before entering');
  if(r.entryClaimed || await Session.exists({reservation:reservationId}).session(session))fail(409,'This booking already has a parking session');
  r.entryClaimed=true;await r.save({session});
  const filter={facility:facilityId,isOccupied:false,...(preferEV===true?{isEV:true}:{})};
  let slot=await Slot.findOneAndUpdate(filter,{$set:{isOccupied:true}},{new:true,sort:{distanceFromEntrance:1},session});
  if(!slot && preferEV===true)slot=await Slot.findOneAndUpdate({facility:facilityId,isOccupied:false},{$set:{isOccupied:true}},{new:true,sort:{distanceFromEntrance:1},session});
  if(!slot)fail(409,'No slots are currently available. Please retry shortly');
  const [s]=await Session.create([{reservation:r._id,facility:facilityId,slot:slot._id,ratePerHourAtEntry:r.ratePerHourAtBooking??(await Facility.findById(facilityId).session(session)).ratePerHour,slotId:`F${slot.floor}-${slot.slotNumber}`}],{session});return s;
 });res.status(201).json(result);
});
router.get('/:id/slot',async(req,res)=>{
 const s=await getOwned(req,req.params.id);res.json({sessionId:s._id,slotId:s.slotId,slot:s.slot,facilityId:s.facility,entryTime:s.entryTime,status:s.status});
});
router.post('/:id/exit-request',async(req,res)=>{
 const result=await transaction(async(txn)=>{
  const s=await getOwned(req,req.params.id,txn);if(s.status!=='active')fail(409,'Exit has already been requested');
  const f=await Facility.findById(s.facility).session(txn);if(!f)fail(409,'Facility is unavailable');
  const now=new Date();const minutes=Math.max(1,Math.ceil((now-s.entryTime)/60000));
  s.status='exit_requested';s.exitRequestTime=now;s.billAmount=Math.round(minutes/60*(s.ratePerHourAtEntry??f.ratePerHour)*100)/100;await s.save({session:txn});return s;
 });res.json(result);
});
router.get('/:id/bill',async(req,res)=>{
 const s=await getOwned(req,req.params.id);if(s.billAmount==null)return res.status(409).json({message:'Exit not yet requested, no bill calculated'});
 res.json({sessionId:s._id,entryTime:s.entryTime,exitRequestTime:s.exitRequestTime,billAmount:s.billAmount,status:s.status});
});
router.post('/:id/release',async(req,res)=>{
 const result=await transaction(async(txn)=>{
  const s=await getOwned(req,req.params.id,txn);if(s.status!=='exit_requested')fail(409,'Request exit before releasing the slot');
  if(!s.exitPaymentConfirmed)fail(409,'Confirm the demo exit payment first');if(!s.exitAuthorizedUntil||s.exitAuthorizedUntil<new Date())fail(409,'Exit authorization expired. Reconfirm payment to renew it');s.status='completed';s.exitTime=new Date();await s.save({session:txn});
  await Slot.updateOne({_id:s.slot},{$set:{isOccupied:false}},{session:txn});
  await Facility.updateOne({_id:s.facility},{$inc:{availableSlots:1}},{session:txn});
  await Reservation.updateOne({_id:s.reservation},{$set:{status:'completed'}},{session:txn});return s;
 });res.json(result);
});

router.post('/:id/confirm-payment',async(req,res)=>{
 const method=req.body.method;if(!['wallet','card'].includes(method))return res.status(400).json({message:'Choose demo wallet or simulated card'});
 const result=await transaction(async(txn)=>{
  const s=await getOwned(req,req.params.id,txn);if(s.status!=='exit_requested')fail(409,'Request exit before confirming payment');
  const now=new Date();if(s.exitPaymentConfirmed&&s.exitAuthorizedUntil>now)fail(409,'Exit payment is already confirmed');
  let total=s.billAmount;
  if(s.exitPaymentConfirmed){const f=await Facility.findById(s.facility).session(txn);const minutes=Math.max(1,Math.ceil((now-s.entryTime)/60000));total=Math.round(minutes/60*(s.ratePerHourAtEntry??f.ratePerHour)*100)/100;}
  const due=Math.max(0,Math.round((total-(s.paidAmount||0))*100)/100);
  const r=await Reservation.findById(s.reservation).session(txn);
  if(method==='wallet'&&due>0){const u=await require('../models/user').findOneAndUpdate({_id:r.user,walletBalance:{$gte:due}},{$inc:{walletBalance:-due}},{session:txn,returnDocument:'after'});if(!u)fail(409,'Insufficient demo credits. Top up the demo wallet or choose simulated card');}
  await require('../models/payment').create([{reservation:r._id,session:s._id,phase:'exit',amount:due,method,status:'succeeded'}],{session:txn});
  s.billAmount=total;s.paidAmount=total;s.exitPaymentConfirmed=true;s.exitPaymentMethod=method;s.exitAuthorizedUntil=new Date(now.getTime()+15*60000);await s.save({session:txn});return s;
 });res.json({...result.toObject(),simulated:true});
});

module.exports=router;
