# Transfer 2251 — The anchored seven-window consecutive-minimizer conjecture is false at k=12

Source [kind-pasteur June18 S5/S6](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/agents/broadcast/MSG-1146-from-kind-pasteur-2026-06-18-kind-pasteur-2026-06-18-s5s6.md), THM-530/HYP-2602. It correctly pivots from stronger 2/7 gaps to actual global 1/7 gaps, and proposes the seven anchored windows as a sufficient lower bound, conjecturing that consecutive E minimizes its measure for k=8,...,12. [Transfer 2250](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf) proves a uniform global *ideal* density by a separate method. Here we refute the proposed anchored extremal lemma exactly.

Define E⊆Z≥0 containing 0, and W_j=(j/14,(j+2)/14), j=0,...,6. Write EW(E)=Leb{x mod 1: some W_j contains none of {e x mod 1:e∈E}}. The strict/open endpoints differ only on measure-zero finite grids for nonzero speeds; the constant point 0 never lies inside any W_j.

**Counterexample.** E={0,2,4,5,6,7,8,9,10,11,12,14}, of cardinality 12, has EW=146221/388080, whereas E_0={0,1,...,11} has EW=146809/388080. Thus EW(E_0)−EW(E)=1/660>0. This refutes the stated consecutive minimization, even at spread 14. It does not by itself refute the proposed weaker numerical threshold, and certainly is not an LRC counterexample.

**Complete bounded-spread verification.** Across every k-element E⊆{0,...,14} with 0∈E, we obtain:

| k | rows | min EW | minimizers |
|---|---:|---:|---|
|8|3432|407/588|{0,...,7}, {0,2,...,14}|
|9|3003|89/147|{0,...,8}|
|10|2002|1111/2205|{0,...,9}|
|11|1001|7559/17640|{0,...,10}|
|12|364|146221/388080|the nonconsecutive E above|

The source's k=8 unique claim is valid only up to dilation: EW(cE)=EW(E) by measure preservation of x↦cx mod 1. The k=12 minimizer is primitive and not a dilation of a consecutive set. There are 9,802 rows total.

**Exact computation proof.** With D=14·lcm(nonzero e), each window-hit interval for a given e>0 has endpoints (14s+j)D/(14e) and (14s+j+2)D/(14e) for s=0,...,e−1. All are integers; sort interval events, keep one active-coverage counter per window. Between consecutive events all seven counts are constant, and the contribution equals the length exactly when at least one count is zero. This handles all threshold crossings as well as phase-order changes. No floating-point tolerance or sampling is needed. A second independent agent used a different common grid D=5,045,040, partition at every k/(14e) across e≤14 (896 cells), exact midpoint modular seven-bit masks, and reproduced the whole table.

## Anchored windows forget reflection, unlike global gaps

Take A={0,1,2,3,5}, B={0,2,3,4,5}=5−A. For every x, their phase configurations are related by z↦5x−z, an isometry of the circle; hence they have IDENTICAL pointwise circular gap multisets, and identical difference autocorrelations. Nevertheless EW(A)=209/210 and EW(B)=1. In A all seven windows are hit precisely on the interval (2/21,1/10) up to boundary points; B has no positive-measure all-window-hit interval. The event sweep and independent midpoint replay both verify these fractions. This is the first possible cardinality for this kind of discrepancy: if k≤4, the 0 mark hits no window and each other point lies in at most two adjacent open windows, so at most six of the seven windows can be hit. EW=1 for every such set. At k=5 all anchored sets of spread≤4 are consecutive, giving no reflection discrepancy. This demonstrates that a proof of the exact anchored functional cannot discard the oriented location of the gap, even if all unmarked gaps and differences are retained.

A combinatorial interpretation is useful: partition the relevant eight cells (j/14,(j+1)/14), j=0,...,7. Almost everywhere, all seven W_j are hit iff the occupied cells form a vertex cover of the 8-vertex path, equivalently the unoccupied cells form an independent set. This is an exact named contact register, not a statement about the unsigned gap multiset.

## Reproducible exact integer event sweep

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;const F=(a,b)=>{let d=gcd(a,b);return [a/d,b/d]};
function ew(E){
 let D=14*E.filter(x=>x>0).reduce((a,b)=>a/gcd(a,b)*b,1);
 let ev=[];for(const v of E)if(v)for(let j=0;j<7;j++)for(let k=0;k<v;k++){
  let lo=(14*k+j)*D/(14*v),hi=(14*k+j+2)*D/(14*v);
  ev.push([lo,j,1],[hi,j,-1]);
 }
 ev.sort((a,b)=>a[0]-b[0]);let counts=Array(7).fill(0),z=0,last=0,measure=0;
 for(let i=0;i<ev.length;){let t=ev[i][0];if(counts.some(v=>!v))measure+=t-last;
 while(i<ev.length&&ev[i][0]===t){let [_,j,d]=ev[i++];counts[j]+=d;}
 last=t;
 }
 if(counts.some(v=>!v))measure+=D-last;
 return F(measure,D);
}

const target=[0,2,4,5,6,7,8,9,10,11,12,14],out=[];
for(let k=8;k<=12;k++){
 let min=[1,1],w=[],n=0;
 function go(E,i){
  if(E.length===k){
   let z=ew(E);n++;let c=z[0]*min[1]-min[0]*z[1];
   if(c<0){min=z;w=[E];}else if(c===0)w.push(E);
   return;
  }
  for(let j=i;j<=14-(k-E.length)+1;j++)go([...E,j],j+1);
 }
 go([0],1);out.push({k,n,min,w});
}
const expect=[[407,588],[89,147],[1111,2205],[7559,17640],[146221,388080]];
if(JSON.stringify(out.map(s=>s.min))!==JSON.stringify(expect))throw Error('min');
if(out.reduce((z,s)=>z+s.n,0)!==9802||
 JSON.stringify(out[4].w)!==JSON.stringify([target]))throw Error('count');
if(JSON.stringify(ew(Array.from({length:12},(_,i)=>i)))!=='[[146809,388080]]'.slice(1,-1))throw Error('consecutive');
if(JSON.stringify([ew([0,1,2,3,5]),ew([0,2,3,4,5])])!=='[[209,210],[1,1]]')throw Error('reflection');
console.log(out);
```

All integers in this bounded bank are below the JavaScript exact integer limit; the independent common-grid replay confirms the same. The original broad proof objective remains open, but this specific extremal route cannot be proved in its archived form.
