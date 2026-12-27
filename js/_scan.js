const fs=require('fs');
const t=fs.readFileSync('qimen_bundle.min.js','utf8');
const titles=['金口诀','神煞','纳音','十二长生','十神'];
for(const ti of titles){
  const key='{title:"'+ti+'"';
  const p=t.indexOf(key);
  if(p<0){ console.log(ti,'not found'); continue; }
  // brace match
  let i=p, depth=0, inStr=null;
  for(; i<t.length; i++){
    const c=t[i];
    if(inStr){ if(c==='\\'){i++;continue;} if(c===inStr) inStr=null; continue; }
    if(c==='"'||c==="'"){ inStr=c; continue; }
    if(c==='{') depth++;
    else if(c==='}'){ depth--; if(depth===0){ i++; break; } }
  }
  const lit=t.slice(p,i);
  let obj=null; try{ obj=new Function('return '+lit)(); }catch(e){ console.log(ti,'eval fail',e.message, lit.length); }
  console.log('===',ti,'len',lit.length, obj? ('blocks:'+(obj.blocks?obj.blocks.length:0)) : '');
  if(obj&&obj.blocks){ obj.blocks.forEach((b,ix)=>console.log('   ',ix,b.t, '(rows '+(b.rows?b.rows.length:0)+')')); }
  fs.writeFileSync('_expl_'+ti+'.json', JSON.stringify(obj));
}
