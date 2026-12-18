const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
const run=vm.runInNewContext(src.slice(0,src.indexOf('function toggle'))+`
tt=sample.map(s=>s.split(' '));
(mask,blocks,cap)=>{away=new Set(teachers.map((_,i)=>i).filter(i=>mask>>i&1));blocked=new Set(blocks);return {tt,result:solve(cap)}}
`);
function maximum(periods,free,cap){
 const memo=new Map();
 function best(k,left){
  if(k===6)return 0;
  const key=k+'-'+left.join('');
  if(memo.has(key))return memo.get(key);
  const ok=free.map((a,i)=>a.includes(k)&&left[i]>0?i:-1).filter(i=>i>=0);
  let score=0;
  function assign(i,taken){
   if(i===ok.length||taken===periods[k]){score=Math.max(score,taken+best(k+1,left));return}
   assign(i+1,taken);left[ok[i]]--;assign(i+1,taken+1);left[ok[i]]++;
  }
  assign(0,0);memo.set(key,score);return score;
 }
 return best(0,free.map(()=>cap));
}
const used=(m,b,c)=>run(m,b,c).result.filter(j=>j.t>=0).length;
assert.equal(used(3,[],1),5);assert.equal(used(3,[],2),8);assert.equal(used(3,[13],2),7);
let tests=0;
for(let mask=0;mask<256;mask++)for(const cap of [1,2,4]){
 const blocked=[2,6,12,28,39],{tt,result}=run(mask,blocked,cap);
 const free=tt.map((row,t)=>row.flatMap((r,p)=>r==='-'&&!(mask>>t&1)&&!blocked.includes(t*6+p)?[p]:[]));
 const tally=Array(6).fill(0),loads=Array(8).fill(0),slots=new Set();
 tt.forEach((row,t)=>row.forEach((r,p)=>{if(r!=='-'&&(mask>>t&1))tally[p]++}));
 assert.equal(result.length,tally.reduce((a,b)=>a+b,0));
 for(const {p,t} of result)if(t>=0){
  assert(free[t].includes(p));assert(++loads[t]<=cap);assert(!slots.has(t*6+p));slots.add(t*6+p);
 }
 assert.equal(slots.size,maximum(tally,free,cap));tests++;
}
console.log(tests+' absence and capacity combinations matched an independent exhaustive solver. Demo checks passed.');
