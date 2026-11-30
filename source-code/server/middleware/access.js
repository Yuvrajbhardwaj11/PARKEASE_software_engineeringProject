const jwt=require('jsonwebtoken');const crypto=require('crypto');
function isDemo(req){const expected=process.env.DEMO_API_KEY;if(!expected)return false;const got=Buffer.from(req.get('x-demo-key')||'');const want=Buffer.from(expected);return got.length===want.length&&crypto.timingSafeEqual(got,want);}
function access(req,res,next){
 if(!process.env.JWT_SECRET || process.env.JWT_SECRET.length<32)return res.status(503).json({message:'Server sign-in is not configured'});
 const publicAuth=req.method==='POST'&&['/auth/login','/auth/register','/auth/operator-register'].includes(req.path);
 const publicRead=req.method==='GET'&&(/^\/facilities(?:\/[a-f\d]{24}(?:\/slots)?)?\/?$/i.test(req.path)||req.path==='/regions');
 if(publicAuth||publicRead)return next();
 if(req.path.startsWith('/health/'))return isDemo(req)?next():res.status(401).json({message:'Private diagnostic key required'});
 const header=req.get('authorization')||'';
 try{if(!header.startsWith('Bearer '))return res.status(401).json({message:'Please sign in to continue'});req.user=jwt.verify(header.slice(7),process.env.JWT_SECRET);if(!req.user.userId)throw new Error();next();}catch{res.status(401).json({message:'Your sign-in expired. Please sign in again'});}
}
function allowed(req,owner){return req.user?.role==='admin'||String(owner)===String(req.user?.userId);}
function admin(req,res,next){return ['operator','admin'].includes(req.user?.role)?next():res.status(403).json({message:'A parking operator account is required'});}
module.exports={access,allowed,admin};
