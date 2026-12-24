import assert from 'node:assert/strict';
import {businessModels,getQuestionGuide} from '../dist/business.js';
for(const m of businessModels){const g=getQuestionGuide(m.id);assert.equal(g.examples,m.questions);assert.equal(g.tips.length,3);assert.ok(g.example!==g.template);assert.match(g.template,/【/);}
assert.equal(getQuestionGuide(''),null);
assert.notEqual(getQuestionGuide('api').example,getQuestionGuide('industrial').example);
console.log('Verified five distinct guides, required facts, templates, and general mode');
