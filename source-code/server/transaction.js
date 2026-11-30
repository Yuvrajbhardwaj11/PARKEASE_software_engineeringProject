const mongoose=require('mongoose');
function fail(status,message){const e=new Error(message);e.status=status;throw e;}
function validId(value){return typeof value==='string' && /^[a-f\d]{24}$/i.test(value);}
async function transaction(action){const session=await mongoose.startSession();try{return await session.withTransaction(()=>action(session));}finally{await session.endSession();}}
module.exports={fail,validId,transaction};
