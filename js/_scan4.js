const fs=require('fs');
const t=fs.readFileSync('qimen_bundle.min.js','utf8');
const p=t.indexOf('const b0={');
let i=t.indexOf('{', p), depth=0, inStr=null;
for(; i<t.length; i++){
  const c=t[i];
  if(inStr){ if(c==='\\'){i++;continue;} if(c===inStr) inStr=null; continue; }
  if(c==='"'||c==="'"){ inStr=c; continue; }
  if(c==='{') depth++;
  else if(c==='}'){ depth--; if(depth===0){ i++; break; } }
}
const lit=t.slice(t.indexOf('{',p), i);
let obj=new Function('return '+lit)();
console.log('title=',obj.title,'blocks=',obj.blocks.length,'keys=',Object.keys(obj).join(','));
obj.blocks.forEach((b,ix)=>console.log(' ',ix, b.t, 'rows='+(b.rows?b.rows.length:0)));
fs.writeFileSync('_jk.json', JSON.stringify(obj));
console.log('json bytes', fs.statSync('_jk.json').size);
// find show function referencing b0
['b0','showJinKou','jinKouJue'].forEach(k=>{ let j=-1,c=0; while((j=t.indexOf(k,j+1))>=0) c++; console.log(k,'refs',c); });
