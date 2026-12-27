const fs=require('fs');
const src=fs.readFileSync('qimen_bundle.min.js','utf8');
const key='{title:"玄女十六字诀"';
const i=src.indexOf(key);
let depth=0,j=i,q=null;
while(j<src.length){
  const ch=src[j];
  if(q){
    if(ch==='\\'){j+=2;continue;}
    if(ch===q) q=null;
    j++;continue;
  }
  if(ch==='"'||ch==="'"||ch==='`'){q=ch;j++;continue;}
  if(ch==='{')depth++;
  else if(ch==='}'){depth--; if(depth===0){j++;break;}}
  j++;
}
const lit=src.slice(i,j);
console.log('len',lit.length);
let obj=null;
try{ obj=(new Function('return '+lit))(); }catch(e){ console.log('eval err',e.message); }
if(!obj){ process.exit(1); }
console.log('keys',Object.keys(obj),'blocks',obj.blocks.length);
fs.writeFileSync('_xn16.json', JSON.stringify(obj));
console.log('bytes', fs.statSync('_xn16.json').size);
