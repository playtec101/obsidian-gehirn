/* Tests of the synthetic public demo only; never production data or model accuracy. */
'use strict';const assert=require('node:assert/strict'),M=require('./model.js');
const seen=new Set(), folders=new Set();let maxdepth=0;
function walk(path,depth){const f=M.folders.get(path);assert(f);assert(!folders.has(path));folders.add(path);maxdepth=Math.max(maxdepth,depth);const direct=M.children(path);for(const r of direct.files){assert(!seen.has(r.id));seen.add(r.id);assert.equal(M.folderOf(r),path);assert(r.id.startsWith('DEMO-'));}for(const c of direct.folders){assert.equal(c.parent,path);walk(c.path,depth+1);}assert.equal(M.count(path),direct.files.length+direct.folders.reduce((s,c)=>s+M.count(c.path),0));}
walk('',0);assert.equal(seen.size,M.records.length);assert.equal(folders.size,M.folders.size);assert(maxdepth>=4);
const r=M.byId.get('DEMO-EIN-02'), b=M.breadcrumb(M.folderOf(r));assert.equal(b[b.length-1].path,'Finanzen/Einkäufe/2026/Februar');assert.equal(b[0].path,'');
const q=M.query('latest-purchase');assert(q.ok);assert.equal(q.answer,'23,45 EUR');assert.equal(q.source.id,r.id);assert(M.query('latest-service').ok);assert(!M.query('invoice-amount').ok);assert(!M.query('unknown').ok);
console.log(`Synthetic demo only: ${seen.size} files, ${folders.size} folders including root, depth ${maxdepth}; all reachable; structured answers and safe abstention OK.`);
