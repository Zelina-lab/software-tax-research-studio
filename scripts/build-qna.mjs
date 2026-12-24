import {readFile,writeFile,mkdir} from 'node:fs/promises';
const read=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
const files=['index.html','style.css','workspace.css','app.js','engine.js','data.js','qna.js','notes.js','business.js','research-lab.js','knowledge-workbench.js','local-answer.js'];
const data=(await read('dist/data.js')).replace(/^export default /,'const data=');
const core=(await read('dist/engine.js')).replace(/^import data[^\n]+\n/,'').replace(/^export /gm,'');
const modules=(await read('api/skills.js')).replace(/^export /gm,'');
const knowledge=(await read('api/knowledge.js')).replace(/^export /gm,'');
const businesses=(await read('dist/business.js')).replace(/^export /gm,'');
const scenario=(await read('api/scenario-language.js')).replace(/^export /gm,'');
const industry=(await read('api/industry.js')).replace(/^import [^\n]+\n/gm,'').replace(/^export /gm,'');
const answer=(await read('api/answer.js')).replace(/^import [^\n]+\n/gm,'').replace(/^export /gm,'');
const shared=[data,core,knowledge,modules,businesses,scenario,industry,answer].join('\n');
await writeFile('dist/local-answer.js',shared+'\nexport {reply,knowledgeCatalog,knowledgeCounts,industryRows};\n');
const assets=Object.fromEntries(await Promise.all(files.map(async f=>['/'+f,await read('dist/'+f)])));
await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
// Public source intentionally contains no private hosting identity.
await writeFile('dist/server/index.js','const ASSETS='+JSON.stringify(assets)+';\n'+[data,core,knowledge,modules,businesses,scenario,industry,answer,await read('api/worker-tail.js')].join('\n'));
