const app = require('./app');
const connectDB = require('./db');
const mongoose = require('mongoose');
const port = Number(process.env.PORT || 5000);
async function start() {
 if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters');
 if (process.env.NODE_ENV === 'production' && (!process.env.DEMO_API_KEY || process.env.DEMO_API_KEY.length < 32)) throw new Error('DEMO_API_KEY must contain at least 32 characters');
 await connectDB();
 const server=app.listen(port,'0.0.0.0',()=>console.log('ParkEase listening on port '+port));
 let closing=false;
 async function stop(){if(closing)return;closing=true;server.close(async()=>{await mongoose.disconnect();process.exit(0);});setTimeout(()=>process.exit(1),10000).unref();}
 process.on('SIGTERM',stop);process.on('SIGINT',stop);
}
if(require.main===module) start().catch(()=>{console.error('Startup failed. Check environment and database access.');process.exit(1);});
module.exports=app;
