const assert=require("node:assert/strict");
const gcd=(a,b)=>b?gcd(b,a%b):a;
function bank(strict=false){
 const seen=new Map;
 for(let q=2;q<=50;q++)for(let a=1;2*a<=q;a++){
  if(gcd(a,q)!==1)continue;
  let must=0,free=0,ok=true;
  const clear=v=>strict?25*Math.min(v*a%q,q-v*a%q)>2*q:25*Math.min(v*a%q,q-v*a%q)>=2*q;
  for(let i=1;i<=12;i++){let l=clear(i),r=clear(i+13);if(!l&&!r){ok=false;break}if(!l&&r)must|=1<<(i-1);if(l&&r)free|=1<<(i-1);}
  if(ok){let k=must+":"+free;if(!seen.has(k))seen.set(k,{a,q,must,free});}
 }
 return [...seen.values()];
}
const raw=bank(),items=raw.filter((x,i)=>!raw.some((y,j)=>i!==j&&(x.free|y.free)===y.free&&(x.must&~y.free)===y.must));
const masks=Array.from({length:4096},(_,i)=>i).filter(m=>m!==0&&m!==1365);
const covers=(x,m)=>(m&~x.free)===x.must;
const strict=bank(true);
assert.deepEqual(masks.filter(m=>!strict.some(x=>covers(x,m))),[40]);
const sample=["4/23","6/25","1/10","1/12","1/11","12/25","9/35","1/9","7/24","2/23","11/31","4/21","3/25","1/20","7/36"];
const selected=sample.map(s=>items.find(x=>x.a+"/"+x.q===s));
assert(selected.every(Boolean));assert(masks.every(m=>selected.some(x=>covers(x,m))));
const bit=i=>1n<<BigInt(i),C=items.map(()=>0n),cs=masks.map(m=>items.map((x,i)=>covers(x,m)?i:-1).filter(i=>i>=0));
for(let j=0;j<masks.length;j++)for(let i of cs[j])C[i]|=bit(j);
let mandatory=[...new Set(cs.filter(a=>a.length===1).flat())],U=(1n<<BigInt(masks.length))-1n;for(let i of mandatory)U&=~C[i];
const msbits=cs.map(a=>a.reduce((s,i)=>s|bit(i),0n)),order=masks.map((x,i)=>i).sort((i,j)=>cs[i].length-cs[j].length);
let nodes=0,memo=new Map;
function exists(U,k){
 nodes++;if(!U)return true;if(k<=0)return false;
 let val=memo.get(U);if(val!==undefined&&val>=k)return false;memo.set(U,k);
 let used=0n,lb=0,first=-1;
 for(let j of order)if(U&bit(j)){if(first===-1)first=j;if(!(used&msbits[j])){used|=msbits[j];if(++lb>k)return false;}}
 for(let i of cs[first])if(exists(U&~C[i],k-1))return true;
 return false;
}
assert(!exists(U,14-mandatory.length));
console.log({raw:raw.length,maximal:items.length,mandatory:mandatory.length,nodes,memo:memo.size,minimum:15,equalityMask:40});