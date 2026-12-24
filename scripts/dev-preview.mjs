import {createServer} from 'node:http';
import {Readable} from 'node:stream';
import worker from '../dist/server/index.js';
const param=(flag,fallback)=>process.argv.includes(flag)?process.argv[process.argv.indexOf(flag)+1]:fallback;
const port=Number(param('--port',process.env.PORT||4173));
createServer(async(req,res)=>{
 try{
  const origin='http://'+(req.headers.host||'127.0.0.1:'+port);
  const options={method:req.method,headers:req.headers};
  if(req.method!=='GET'&&req.method!=='HEAD') {options.body=Readable.toWeb(req);options.duplex='half';}
  const out=await worker.fetch(new Request(new URL(req.url,origin),options));
  res.writeHead(out.status,Object.fromEntries(out.headers));
  if(out.body)Readable.fromWeb(out.body).pipe(res);else res.end();
 }catch{res.writeHead(500);res.end('Preview error');}
}).listen(port,param('--host','127.0.0.1'));
