# Future-residual quotient of the exact signed-capacity DP

The [Parmenides replay](https://github.com/eliottcassidy2000/each-problem/commit/03277501ffe870e56c12e83b8f3ebfcb2eefd9cd) of the [multi-label signed-margin theorem](https://github.com/eliottcassidy2000/each-problem/commit/12bd6d73331eba427f0413730ac10d2277d9693d) was independently executed unchanged: maximum 1,526 saved bits, 972 erased sites, 17,633 aggregate states, 31 peak states; 2,230 literal canonical-baseline alternative tests pass. This is the genuine 8,192 half-gap panel, not the infinite prime conjecture.

## Exact future quotient

At each boundary j before the next eligible source, record:

* the union F of future sites directly pair-forbidden by previously selected sites (Euclid's [future-neighbor mask](https://github.com/eliottcassidy2000/each-problem/commit/5e49409de7b2635a126d760027488f1e3cde22cd));
* for each compiled capacity prefix check whose final site k is still future, let u be the sum of already-selected charges, c its bound after charging site k, and R the sum of possible future charges excluding k and F. If k is forbidden, drop the check. Otherwise retain max(0,R−c+u).

The second coordinate is zero precisely when every possible remaining selection passes that check. If positive it reconstructs c−u exactly since R depends only on F and the fixed future check. Even a negative residual bound is retained. Thus histories with the same signature accept exactly the same future subsets, because future pair restrictions among those subsets are fixed and independent of the past. This is an exact language quotient, not a heuristic or a dominance assumption. It permits the old live-mask representative to be retained merely to execute the next transition; the key is the future language register. All checks are nonnegative and individual admissibility is unchanged.

Optimizing the primary bit weight and then the erased-site count in either direction gives the following exact endpoints among weight-optimal sets (not a claim that every intermediate count occurs):

| tie policy | saved bits | erased sites | canonical alternative tests |
|---|---:|---:|---:|
| maximize sites | 1526 | 999 | 2187 |
| minimize sites | 1526 | 918 | 2304 |

Both canonical-minimum baselines pass all signed gates, binary row 64, and entire leading wall. The same DP visits only 11,429 states total, maximum 9. The strict improvement over the previous 31 states is achieved without weakening any constraint. All claims concern the additive-superposition certificate on the original baseline; no online-advice accounting or general nonlinear erasure optimum is implied.

## Replay

Append the following function to the JavaScript in the cited Parmenides proof, replacing its final verdict call. For minimal site count change the tie comparison `old[3]<sites` to `old[3]>sites`.

```js

function quotient(){
 const t=data(),d=get(t,t.x,t.V.map((v,i)=>v.length>1?i:-1).filter(i=>i>=0)), {last,pairs,ends}=compile(d,t.K);
 const futurePairs=Array.from({length:t.K},()=>[]);
 for(let j=0;j<t.K;j++)for(let i=Math.max(0,j-64);i<j;i++)if(pairs[j]&(1n<<BigInt(j-i)))futurePairs[i].push(j);
 // Keep every future prefix check only when it can see an earlier selected source.
 const affects=Array.from({length:t.K+1},()=>[]);
 for(let j=0;j<t.K;j++)for(const a of ends[j]){
   let min=j;for(const [bit,v] of a.vals)min=Math.min(min,j-(bit.toString(2).length-1));
  for(let k=min+1;k<=j;k++)affects[k].push([j,a]);
 }
 function key(mask,j){
  let forb=0n;
  for(let i=Math.max(0,j-64);i<j;i++)if(mask&(1n<<BigInt(j-i)))for(const k of futurePairs[i])if(k>=j)forb|=1n<<BigInt(k-j);
  let out=[forb.toString(36)];
  // Past contribution only; future capacity remains unchanged. Clip if all future contributions fit.
  for(const [k,a] of affects[j]){
   let used=0,remain=0;for(const [bit,v] of a.vals){let l=k-(bit.toString(2).length-1);if(l<j){if(mask&(1n<<BigInt(j-l)))used+=v;}else if(!(forb&(1n<<BigInt(l-j))))remain+=v;}
   // The rightmost candidate is already forbidden, or remaining contributions cannot violate constraint.
   out.push(forb&(1n<<BigInt(k-j))?0:Math.max(0,remain-(a.cap-used)));
  }
  return out.join(",");
 }
 let st=new Map([["",[0,0n,null,0]]]),peak=0,total=0;
 for(const [z,x] of d.all.entries()){
  const i=x.i,j=d.all[z+1]?.i??t.K,sh=BigInt(j-i);let keep=0n;
  for(let k=Math.max(0,j-64);k<j;k++)if(last[k]>=j)keep|=1n<<BigInt(j-k);
  let nxt=new Map();const put=(mask,count,back,sites)=>{const sig=key(mask,j),old=nxt.get(sig);if(!old||old[0]<count||old[0]===count&&old[3]<sites)nxt.set(sig,[count,mask,back,sites]);};
  for(const [weight,mask,back,sites] of st.values()){
   const nm=(mask<<sh)&keep;put(nm,weight,back,sites);
   if(!(mask & pairs[i])&&ends[i].every(({cap,vals,mask:all})=>!(mask&all)||vals.reduce((s,[bit,v])=>s+((mask&bit)?v:0),0)<=cap))put(nm|((1n<<sh)&keep),weight+x.cost,[i,back],sites+1);
  }st=nxt;peak=Math.max(peak,st.size);total+=st.size;
 }
 const [weight,mask,link]=st.values().next().value,sel=[];for(let cur=link;cur;cur=cur[1])sel.push(cur[0]);sel.reverse();
 const b=t.x.slice();for(const i of sel)b[i]=t.V[i][0];const z=get(t,b,sel);const sel2=select(z,(a,b)=>a.i-b.i);
 return {weight,n:sel.length,peak,total,bad:z.bad.length,coherent:sel2.length,verify:sel.reduce((s,i)=>s+t.V[i].length-1,0),wall:z.rows.every(row=>row[0]<=1),binary:z.rows[t.R].every(x=>x<=1)};
}
console.log(quotient());
```

The archive's [ordered Smith occupancy](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) distinguishes the ordering of surplus bits from the total. The [reflected progression banks](https://github.com/eliottcassidy2000/math/blob/0baba769757cec940c861d932f0c8b1ac1954012/research/gilbreath-exact-extreme-folds-linear-residue-piece-budget.md) retain physical holes rather than interval hulls, analogous to removing a forbidden site before summing remaining charge. The [fixed-row numerator synchrony](https://github.com/eliottcassidy2000/math/blob/8ea158c6390a49d667a430eb8957418519bde9fc/research/erdos_straus_fixed_row_numerator_periodicity_and_simultaneous_lifts_20261214.md) separates a common finite profile from the original labels. Here the language quotient is exact because we retain every still-binding capacity, not because profile equality alone is always sufficient.
