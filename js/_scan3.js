const fs=require('fs');
const t=fs.readFileSync('qimen_bundle.min.js','utf8');
let i=-1, hits=[];
while((i=t.indexOf('toc:!0', i+1))>=0) hits.push(i);
console.log('toc objects:', hits.length);
hits.forEach(p=>{ const pre=t.slice(Math.max(0,p-80),p); const m=/title:"([^"]{1,30})"/.exec(t.slice(p,p+200)); console.log(p, m?m[1]:'(?)', '|', JSON.stringify(pre.slice(-40))); });
