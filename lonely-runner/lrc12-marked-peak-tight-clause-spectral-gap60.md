# Marked spectral-gap lanes: use the putative peak itself

In the [bounded 12-speed gap exclusion](https://github.com/eliottcassidy2000/each-problem/commit/46a9b4cf64d55f7be622bd595689efa0f2701633), keep exactly the same 155 physical contact lanes through B=60. In a lane with putative global maximum M=r/s (strictly between 1/13 and 2/25), a witness must hit the speed mask with clearance **at most M** at every tick. Thus use z*s≤r*q for a folded numerator z at denominator q, instead of 25z<2q. Equality matters: a second maximizing tick is not an obstruction. The allowed speeds must still have clearance at least M at the marked peak, as before.

Keeping the original packing and branch routine and making only this clause change reduces the node count from 8,274,215 to 6,362,754, with no survivor. Memoizing the actual set of selected additional speeds further reduces to 4,629,970 distinct nodes. This is legitimate because the clause bank is fixed within a lane, the remaining clauses are determined by the chosen set, and the remaining slot count is ten minus its cardinality. The heaviest lane in the sharpened run, (11,27) at 17/38, needs 281,201 nodes without memoization and 126,009 distinct nodes with it. This is a branch certificate, not a replacement by a fractional dual. All contact lanes still fail, but no height beyond 60 or unrestricted gap is asserted.

## Replay (memoized)

```js
const B=60;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const bit=w=>1n<<BigInt(w-1);
const pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};
let cuts=[];
for(let q=2;q<=2*B;q++)for(let k=1;k*2<=q;k++)if(gcd(k,q)===1){
  let base=[];
  for(let w=1;w<=B;w++){
    let r=w*k%q;
    base.push([Math.min(r,q-r),bit(w)]);
  }
  cuts.push([q,base]);
}

let lanes=[],seen=new Set();
for(let u=1;u<=B;u++)for(let v=u+1;v<=B;v++){
  let s=u+v;
  for(let k=1;k*2<=s;k++){
    let r=Math.min(u*k%s,s-u*k%s);
    if(13*r<=s||25*r>=2*s)continue;
    let g=gcd(k,s),a=k/g,b=s/g,forced=bit(u)|bit(v);
    let key=[a,b,forced.toString()].join(',');
    if(seen.has(key))continue;
    seen.add(key);
    let allowed=0n;
    for(let w=1;w<=B;w++){
      let z=Math.min(w*k%s,s-w*k%s);
      if(z>=r)allowed|=bit(w);
    }
    lanes.push({u,v,a,b,forced,allowed,r,s});
  }
}
let nodes=0,passed=[],results=[];
let grouped=new Map(); for(let {u,v,a,b,forced,allowed,r,s} of lanes){
  let g=gcd(r,s), key=r/g+'/'+s/g; if(!grouped.has(key)){grouped.set(key,[...new Set(cuts.map(([q,bb])=>bb.reduce((m,[z,w])=>z*s<=r*q?m|w:m,0n))) ]);} let ticks=grouped.get(key); let clauses=[...new Set(ticks.filter(t=>!(t&forced))
                                    .map(t=>t&allowed&~forced))];
  if(clauses.includes(0n)){results.push({u,v,a,b,empty:1});continue;}
  clauses.sort((a,b)=>pop(a)-pop(b));
  let minimal=[];
  for(let x of clauses)if(!minimal.some(y=>(y&x)===y))minimal.push(x);
  let n=0;
  const seenF=new Set();
function search(cs,left,selected=0n){
    if(seenF.has(selected))return false;
    seenF.add(selected); n++;
    if(!cs.length)return true;
    if(!left)return false;
    let used=0n,count=0;
    for(let x of cs)if(!(x&used)){used|=x;if(++count>left)return false;}
    for(let x=cs[0];x;x&=x-1n){let b=x&-x;
      let z=cs.filter(s=>!(s&b));
      if(search(z,left-1,selected|b))return true;}
    return false;
}
  let ok=search(minimal,10);
  nodes+=n;
  if(ok)passed.push({u,v,a,b});
  results.push({u,v,a,b,n,ok});
}
console.log({B,lanes:lanes.length,nodes,passed,top:results.sort((a,b)=>(b.n??0)-(a.n??0)).slice(0,5)});
if(passed.length)throw Error("Not closed");
```
