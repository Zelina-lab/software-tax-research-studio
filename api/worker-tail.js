// Sites Dispatch handles site access. This Worker exposes no write or logging endpoint.
const headers={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow'};
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8'};
const json=(obj,status=200,more={})=>new Response(JSON.stringify(obj),{status,headers:{...headers,'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store',...more}});
async function bounded(r){
  if(Number(r.headers.get('Content-Length')||0)>12000)throw new RangeError();
  const reader=r.body?.getReader();if(!reader)return '';
  const decoder=new TextDecoder('utf-8',{fatal:true});let size=0,out='';
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>12000){await reader.cancel();throw new RangeError();}out+=decoder.decode(value,{stream:true});}return out+decoder.decode();}
  finally{reader.releaseLock();}
}
export default {async fetch(request){
 const url=new URL(request.url),path=url.pathname;
 if(path==='/api/v1/ask'){
  if(request.method!=='POST')return json({error:'method_not_allowed',message:'使用 POST。'},405,{Allow:'POST'});
  const origin=request.headers.get('Origin');
  if(origin&&origin!==url.origin)return json({error:'forbidden_origin'},403);
  if(request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()!=='application/json')return json({error:'unsupported_media_type'},415);
  let body;
  try{body=JSON.parse(await bounded(request));}catch(e){return json({error:e instanceof RangeError?'payload_too_large':'invalid_json'},e instanceof RangeError?413:400);}
  try{return json(reply(body));}catch(e){return json({error:'invalid_input',message:e.message},422);}
 }
 if(path==='/api/health')return json({status:'ok',service:'software-tax-qna',snapshot:'2026-12-08',industry_snapshot:'2026-12-24',policy_supplement:'2026-12-24',coverage:knowledgeCounts()});
 if(path==='/api/v1/ask/schema')return json({endpoint:'/api/v1/ask',method:'POST',body:{question:'必填，1–600字',history:'可选，最近最多3条问题',scenario_context:'可选，上一轮 scenario_inputs；只在显式追问沿用',jurisdiction:'可选，中国大陆属地',business_model:'可选，saas / license / industrial / api / deal',as_of:'可选，YYYY-MM-DD',scenario:{sales:1000,wages:500,other:12,output:6,compute:200,rate:6,share:100,salesDelta:0}},modes:['answered','scenario','needs_verification','needs_inputs','out_of_scope'],auth:'公开访问；浏览器同源请求',storage:'不存储提问及答案'});
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD',...headers}});
 const key=path==='/'||path==='/ask'?'/index.html':path;
 if(!Object.hasOwn(ASSETS,key))return new Response('Not found',{status:404,headers});
 const type=types[key.slice(key.lastIndexOf('.'))];
 return new Response(request.method==='HEAD'?null:ASSETS[key],{headers:{...headers,'Content-Type':type,'Cache-Control':'no-cache',
  'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'self' https://chatgpt.com"}});
}};
