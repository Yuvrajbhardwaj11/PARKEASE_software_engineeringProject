const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
const root=path.resolve(__dirname,'..'),workspace=path.resolve(root,'../..');
const local=path.join(workspace,'work/india-v2-local');fs.mkdirSync(local,{recursive:true});
const fallback=path.join(workspace,'work/release/ParkEase/server/node_modules');
process.env.NODE_PATH=[path.join(root,'server/node_modules'),fallback].join(path.delimiter);require('node:module').Module._initPaths();
let database,server,stopping=false,log;
async function stop(code=0){if(stopping)return;stopping=true;if(server)await new Promise(r=>server.close(r));try{await require('mongoose').disconnect()}catch{}if(database&&!database.killed){database.kill();await new Promise(r=>{database.once('exit',r);setTimeout(r,5000).unref()})}if(log)log.end();process.exit(code)}
process.on('SIGINT',()=>stop());process.on('SIGTERM',()=>stop());
(async()=>{
 const mongoose=require('mongoose');
 const binary='C:/Program Files/MongoDB/Server/8.0/bin/mongod.exe';
 if(!fs.existsSync(binary))throw Error('MongoDB is missing: '+binary);
 if(!fs.existsSync(path.join(root,'client/dist/index.html')))throw Error('Website build is missing. Run npm run build in the new V2 folder.');
 const dbPath=path.join(local,'persistent-database');fs.mkdirSync(dbPath,{recursive:true});
 const logPath=path.join(local,'mongodb.log');log=fs.createWriteStream(logPath,{flags:'a'});
 console.log('Starting the separate local database. Please wait...');
 database=spawn(binary,['--dbpath',dbPath,'--port','27039','--bind_ip','127.0.0.1','--replSet','parkeaseIndiaLocal','--oplogSize','16','--setParameter','diagnosticDataCollectionEnabled=false','--wiredTigerCacheSizeGB','0.25','--wiredTigerEngineConfigString','log=(file_max=1MB,prealloc=false)'],{windowsHide:true,stdio:['ignore','pipe','pipe']});
 database.stdout.pipe(log);database.stderr.pipe(log);let dbExit;database.once('exit',code=>{dbExit=code});database.once('error',e=>{dbExit=e.message});
 const direct='mongodb://127.0.0.1:27039/?directConnection=true';let client;
 for(let n=0;n<40;n++){
  if(dbExit!==undefined)throw Error('Local MongoDB stopped ('+dbExit+'). Details: '+logPath);
  try{client=new mongoose.mongo.MongoClient(direct,{serverSelectionTimeoutMS:1000});await client.connect();break}catch(e){await client?.close();client=null;await new Promise(r=>setTimeout(r,500))}
 }
 if(!client)throw Error('Cannot connect to the local database. Details: '+logPath);
 try{await client.db('admin').command({replSetGetStatus:1})}catch(e){if(e.code===94)await client.db('admin').command({replSetInitiate:{_id:'parkeaseIndiaLocal',members:[{_id:0,host:'127.0.0.1:27039'}]}});else throw e}
 let primary=false;for(let n=0;n<40;n++){const h=await client.db('admin').command({hello:1});if(h.isWritablePrimary){primary=true;break}await new Promise(r=>setTimeout(r,500))}
 await client.close();if(!primary)throw Error('The local database is not ready yet. Retry this launcher.');
 const keyPath=path.join(local,'signing.key');if(!fs.existsSync(keyPath))fs.writeFileSync(keyPath,crypto.randomBytes(32).toString('hex'));
 process.env.MONGO_URI='mongodb://127.0.0.1:27039/?replicaSet=parkeaseIndiaLocal';process.env.MONGO_DB_NAME='parkease_india_v2_local';process.env.JWT_SECRET=fs.readFileSync(keyPath,'utf8');process.env.NODE_ENV='development';
 await require(path.join(root,'server/db'))();
 const app=require(path.join(root,'server/app'));
 server=await new Promise((resolve,reject)=>{const s=app.listen(3000,'127.0.0.1',()=>resolve(s));s.once('error',reject)});
 for(const route of ['/api/health/live','/api/facilities','/','/admin.html']){const r=await fetch('http://127.0.0.1:3000'+route);if(!r.ok)throw Error(route+' returned '+r.status)}
 console.log('\nREADY - all local page and database checks passed.\nCustomer: http://127.0.0.1:3000/\nAdmin:    http://127.0.0.1:3000/admin.html\nKeep this window open. Press Ctrl+C to stop.');
 if(process.env.PARKEASE_CHECK_ONLY==='1')return stop();
 if(process.env.PARKEASE_NO_BROWSER!=='1')spawn('cmd.exe',['/c','start','','http://127.0.0.1:3000/'],{windowsHide:true,stdio:'ignore'}).on('error',()=>{});
})().catch(async e=>{console.error('\nSTARTUP ERROR: '+e.message+(e.cause?' - '+e.cause.message:''));await stop(1)});



