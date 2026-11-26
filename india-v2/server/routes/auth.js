const express=require('express');const bcrypt=require('bcryptjs');const jwt=require('jsonwebtoken');const User=require('../models/user');
const router=express.Router();
async function register(req,res,role){
 const name=typeof req.body.name==='string'?req.body.name.trim():'';
 const email=typeof req.body.email==='string'?req.body.email.trim().toLowerCase():'';
 const password=req.body.password;
 if(!name || name.length>100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254 || typeof password!=='string' || password.length<8 || Buffer.byteLength(password)>72)return res.status(400).json({message:'Enter your name, a valid email, and a password of 8 to 72 bytes'});
 if(await User.exists({email}))return res.status(409).json({message:'A user with this email already exists'});
 const u=await User.create({name,email,passwordHash:await bcrypt.hash(password,10),role});
 res.status(201).json({id:u._id,name:u.name,email:u.email,createdAt:u.createdAt});
}
router.post('/register',(req,res)=>register(req,res,'driver'));
router.post('/operator-register',(req,res)=>register(req,res,'operator'));
router.post('/login',async(req,res)=>{
 const email=typeof req.body.email==='string'?req.body.email.trim().toLowerCase():'';const password=req.body.password;
 if(!email || typeof password!=='string' || !password)return res.status(400).json({message:'Email and password are required'});
 const u=await User.findOne({email});
 if(!u || !await bcrypt.compare(password,u.passwordHash))return res.status(401).json({message:'Invalid email or password'});
 const token=jwt.sign({userId:u._id,role:u.role},process.env.JWT_SECRET,{expiresIn:'7d'});
 res.json({token,id:u._id,name:u.name,email:u.email,role:u.role});
});
module.exports=router;
