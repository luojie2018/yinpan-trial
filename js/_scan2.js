const fs=require('fs');
const t=fs.readFileSync('qimen_bundle.min.js','utf8');
for(const ti of ['金口诀','神煞','纳音','十二长生','十神']){
  let idx=-1, out=[];
  while((idx=t.indexOf('title:"'+ti+'"', idx+1))>=0){
    out.push(idx);
  }
  console.log(ti, 'occurrences', out.length, out.slice(0,3).map(p=>JSON.stringify(t.slice(Math.max(0,p-60), p+60))).join('\n  '));
}
