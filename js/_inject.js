const fs=require('fs');
const data=fs.readFileSync('_xn16.json','utf8');
let f=fs.readFileSync('extra_badges.js','utf8');
if(f.indexOf('window.QM_XN16')>=0){ console.log('already'); process.exit(0); }
const head='/* 玄女十六字诀全文（从内核 bundle 抽出的原生数据，自带渲染，不依赖内核弹窗） */\nwindow.QM_XN16 = '+data+';\n\n';
fs.writeFileSync('extra_badges.js', head+f);
console.log('ok', fs.statSync('extra_badges.js').size);
