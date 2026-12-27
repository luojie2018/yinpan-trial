const fs=require('fs');
const d=JSON.parse(fs.readFileSync('_jk_help.json','utf8'));
const esc=s=>String(s);
let toc='';
d.blocks.forEach((b,ix)=>{ toc+='<a href="#ch'+ix+'">'+b.t+'</a>'; });
let body='';
d.blocks.forEach((b,ix)=>{
  body+='<section id="ch'+(ix+1)+'" class="ch"><h2><span class="num">'+(ix+1)+'</span>'+b.t+'</h2>';
  b.rows.forEach(r=>{
    const s=String(r).trim();
    if(!s) return;
    if(s==='<code>`</code>'){ return; }
    if(s==='---'){ body+='<hr>'; return; }
    if(/^\|/.test(s) && s.indexOf('---')<0){
      body+='<div class="tbl">'+s.replace(/^\|/,'').replace(/\|$/,'').split('|').map(c=>'<span>'+c.trim()+'</span>').join('')+'</div>';
      return;
    }
    if(/^<b/.test(s) && s.indexOf('</b>')>0 && s.replace(/<[^>]+>/g,'').length<=16){ body+='<h3>'+s+'</h3>'; return; }
    body+='<p>'+s+'</p>';
  });
  body+='</section>';
});
const html=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>金口诀 · 十四讲（臣本布衣 内置教材）</title>
<style>
:root{--bg:#0f1420;--card:#151b28;--fg:#cdd6e3;--dim:#8b97a8;--gold:#d7ba6a;--line:rgba(255,255,255,.09)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.9 "PingFang SC","Microsoft YaHei",system-ui,sans-serif}
header{padding:26px 28px 18px;border-bottom:1px solid var(--line);background:linear-gradient(180deg,#141a26,#0f1420)}
header h1{margin:0 0 6px;font-size:24px;color:var(--gold);letter-spacing:1px}
header .sub{color:var(--dim);font-size:13px}
.wrap{display:flex;align-items:flex-start;gap:0}
nav{position:sticky;top:0;width:260px;flex:0 0 260px;max-height:100vh;overflow:auto;padding:18px 12px;border-right:1px solid var(--line);background:#121826}
nav .t{color:var(--dim);font-size:12px;margin:4px 8px 8px;letter-spacing:1px}
nav a{display:block;padding:7px 10px;margin:2px 0;color:var(--fg);text-decoration:none;font-size:13.5px;border-radius:7px;border:1px solid transparent}
nav a:hover{background:#1b2331;border-color:var(--line);color:var(--gold)}
main{flex:1;min-width:0;padding:22px 34px 120px;max-width:900px}
.ch{margin-bottom:44px;padding-bottom:26px;border-bottom:1px dashed var(--line)}
.ch h2{font-size:21px;color:#e9eef6;margin:8px 0 18px;padding-left:12px;border-left:4px solid var(--gold)}
.ch h2 .num{display:inline-block;min-width:26px;color:var(--gold);font-size:15px;margin-right:4px}
.ch h3{font-size:16.5px;color:var(--gold);margin:22px 0 8px}
p{margin:7px 0;text-align:justify}
b{color:#f0e6c8}
code{background:#1c2534;border-radius:4px;padding:0 4px;color:#9fb6d0}
hr{border:0;border-top:1px solid var(--line);margin:18px 0}
.tbl{display:flex;flex-wrap:wrap;gap:0;margin:8px 0;border:1px solid var(--line);border-radius:8px;overflow:hidden}
.tbl span{flex:1 1 0;min-width:120px;padding:8px 12px;border-right:1px solid var(--line);font-size:14px;color:#dbe3ee}
.tbl span:last-child{border-right:0}
.top{position:fixed;right:18px;bottom:18px;background:#1b2331;color:var(--gold);border:1px solid var(--line);border-radius:20px;padding:8px 14px;font-size:13px;text-decoration:none}
@media (max-width:860px){nav{display:none}main{padding:16px 16px 90px}}
</style></head>
<body>
<header><h1>金口诀 · 十四讲</h1>
<div class="sub">人元 · 贵神 · 将神 · 地分　（大金口 · 四位断课）　共 14 章 · 从「臣本布衣」阴盘奇门内置教材导出</div></header>
<div class="wrap"><nav><div class="t">目录</div>${toc}</nav><main>${body}</main></div>
<a class="top" href="#">↑ 目录</a>
</body></html>`;
fs.writeFileSync('C:/Users/Lenovo/Doubao/chats/2026-12-12/new-chat/金口诀十四讲.html', html, 'utf8');
console.log('bytes', fs.statSync('C:/Users/Lenovo/Doubao/chats/2026-12-12/new-chat/金口诀十四讲.html').size);
