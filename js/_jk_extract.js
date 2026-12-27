const fs=require('fs');
const t=fs.readFileSync('yinpan_app.js','utf8');
const p=t.indexOf('const JK_HELP = {');
let i=t.indexOf('{',p), depth=0, inStr=null;
for(; i<t.length; i++){
  const c=t[i];
  if(inStr){ if(c==='\\'){i++;continue;} if(c===inStr) inStr=null; continue; }
  if(c==='"'||c==="'"||c==='`'){ inStr=c; continue; }
  if(c==='{') depth++;
  else if(c==='}'){ depth--; if(depth===0){ i++; break; } }
}
const lit=t.slice(t.indexOf('{',p), i);
const obj=new Function('return '+lit)();
fs.writeFileSync('_jk_help.json', JSON.stringify(obj));
console.log('blocks', obj.blocks.length, 'rows', obj.blocks.reduce((a,b)=>a+b.rows.length,0), 'bytes', fs.statSync('_jk_help.json').size);
obj.blocks.forEach((b,ix)=>console.log(ix, b.t, b.rows.length));
