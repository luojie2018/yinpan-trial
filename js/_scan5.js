const fs=require('fs');
const t=fs.readFileSync('qimen_bundle.min.js','utf8');
let i=-1,c=0;
while((i=t.indexOf('金口诀', i+1))>=0 && c<25){
  console.log('---', i, JSON.stringify(t.slice(Math.max(0,i-90), i+90)));
  c++;
}
console.log('=== showJinKou ===');
let j=t.indexOf('showJinKou'); console.log(JSON.stringify(t.slice(j-200, j+300)));
