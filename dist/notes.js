const KEY='software-tax-notes-v1';
export const names={answer:'问答',source:'政策来源',calc:'测算'};
const bracketed=x=>String(x||'').trim();
const clean=x=>String(x).replace(/[&<>\r\n]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\r':' ','\n':' '}[c]));
export function loadNotes(){
 try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[];}catch{return [];}
}
function write(v){try{localStorage.setItem(KEY,JSON.stringify(v));}catch{throw Error('当前浏览器无法保存笔记，请检查存储权限或空间。');}}
function linkOk(url){try{return new URL(url).protocol==='https:';}catch{return false;}}
export function saveNote({kind,title,sections=[],sources=[],metrics=null,sourceKey=''}) {
 if(!Object.hasOwn(names,kind))throw Error('这个内容暂不可存为笔记。');
 const all=loadNotes();
 const item={id:globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random(),kind,
   title:bracketed(title).slice(0,600),sections:sections.slice(0,14).map(x=>String(x).slice(0,1900)),
   sources:sources.filter(x=>linkOk(x.url)).slice(0,18).map(({id,title,url,status})=>({id,title,url,status})),
   metrics,sourceKey,at:new Date().toISOString()};
 if(kind==='source'&&sourceKey&&all.some(n=>n.kind==='source'&&n.sourceKey===sourceKey))return '这条政策已在研究笔记中。';
 if(all.length>=100)throw Error('笔记已满（最多 100 条）。请先导出并整理几条。');
 write([item,...all]);return '已保存到研究笔记（当前浏览器）。';
}
export function deleteNote(id){write(loadNotes().filter(x=>x.id!==id));}
export function notesMarkdown(items){
 const txt=['# 软件财税研究笔记','','提醒：以下是保存时的政策快照、用户问题和模型假设。请先核对原文及适用期间，再用于报告或申报。'];
 for(const it of items){
   txt.push('','## '+clean(it.title),'- 类型：'+names[it.kind]+'；保存日期：'+it.at.slice(0,10));
   for(const line of it.sections)txt.push('- '+clean(line));
   if(it.sources.length){
     txt.push('','**来源**');
     for(const source of it.sources)if(linkOk(source.url))txt.push('- '+clean(source.title)+'（'+source.url+'）'+(source.status?'；'+clean(source.status):''));
   }
 }
 return txt.join('\n')+'\n';
}
export function downloadNotes(items){
  const url=URL.createObjectURL(new Blob([notesMarkdown(items)],{type:'text/markdown;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='软件财税研究笔记.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1800);
}
export function fmt(n){return new Intl.NumberFormat('zh-CN',{maximumFractionDigits:4}).format(n);}
export function noteMetrics(result,input={}){
 return {base:result.base,alt:result.alt,delta:result.delta,credit:result.credit,compute:input.compute??null,share:input.share??null};
}
export function compareNotes(a,b){
 if(!a?.metrics||!b?.metrics||a.id===b.id)return null;
 const keys=[['base','原应纳增值税','万元'],['alt','替代后应纳增值税','万元'],['delta','本环节应纳变化','万元'],['credit','当期算力可抵进项','万元'],['compute','外购算力净价','万元'],['share','当期可抵比例','%']];
 return keys.map(([k,title,unit])=>({title,unit,a:a.metrics[k],b:b.metrics[k],difference:a.metrics[k]==null||b.metrics[k]==null?null:b.metrics[k]-a.metrics[k]}));
}
