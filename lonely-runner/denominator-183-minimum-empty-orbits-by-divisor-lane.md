# The empty unit orbit at denominator 183 starts at eight speeds

30 December 2026. For the exact [primitive orbit moments](https://github.com/eliottcassidy2000/each-problem/commit/5ff27e7cb12e64774befc587d3b8d4ee2ac8f3d8), keep the same positive threshold 14/183 and the 60 antipodal unit witness classes.

Among arbitrary residue speed banks that have no zero residue, the minimum size blocking every witness is eight. Every size-eight blocker has exactly six unit speeds and two proper multiples of 3. In particular, eight distinct unit speeds cannot block the full orbit. A minimum witness is (1,65,58,64,81,63,62,4). Adding extra speeds preserves blocking at this modulus, so none of these facts asserts absence of a witness at any other denominator.

## Why the lane matters

Represent each speed x by the positive representative of its antipodal class. Its incidence set is the set of unit witness classes t with least absolute residue of xt at most 13. The 60 unit speeds each cover nine classes; the 30 proper multiples of 3 each cover eight (four on the mod-61 quotient and both lifts), and the single class represented by 61 covers none. Thus a minimum cover never uses 61. Duplicate masks are allowed by the search, so the impossibility bounds apply even if the input is a multiset. The displayed witness is primitive with distinct nonzero sign classes, so the minimum is attained in that ensemble.

## Exhaustive search certificate

Choose any uncovered class; every completion contains a still-allowed speed incident to it. Branch over all such speeds, memoizing the union and residual capacities. Prune by the upper bound 9u+8w for the cardinality still coverable. The table for exact capacity u=0,…,8 with w=8−u has feasibility false except at u=6. With the sole size-eight capacity pair (6,2), a smaller cover would also be admissible under an adjacent capacity pair: any sub-eight cover with ≤6 unit and ≤2 nonunit speeds has either ≤5 unit or ≤1 nonunit. Hence the size-eight capacity table itself proves the lower bound seven is impossible. The general measure argument in the cited source cannot read these exact lane capacities.

```js
const q=183,g=(a,b)=>b?g(b,a%b):a,abs=x=>Math.min(x%q,q-x%q);
const U=Array.from({length:91},(_,i)=>i+1).filter(i=>g(i,q)===1), F=(1n<<60n)-1n;
const M=Array.from({length:91},(_,i)=>i+1).map(x=>[
 x,U.reduce((f,t,i)=>f|(abs(x*t)<14?1n<<BigInt(i):0n),0n),+(x%3!==0)
]).filter(x=>x[1]);
const groups=U.map((_,i)=>M.filter(([,v])=>v&(1n<<BigInt(i))));
const pc=x=>{let s=0;while(x){x&=x-1n;s++}return s};
for(let l=0;l<=8;l++){
 let calls=0, memo=new Set();
 function f(v,u,w){
  calls++;const n=60-pc(v); if(!n)return []; if(n>9*u+8*w)return null;
  const key=v*256n+BigInt(16*u+w); if(memo.has(key))return null;memo.add(key);
  let G=null,min=1e9;
  for(let i=0;i<60;i++)if(!(v&(1n<<BigInt(i)))){
   const W=groups[i].filter(([x,t,z])=>z?u:w)
     .map(([x,t,z])=>[x,t|v,z,pc(t&~v)])
     .filter(y=>n-y[3]<=9*u+8*w-8-y[2]);
   if(W.length<min){G=W;min=W.length;} if(!min)break;
  }
  for(const [x,t,z] of G.sort((a,b)=>b[3]-a[3])){
   const r=f(t,u-z,w-(1-z));if(r)return [x,...r];
  }
  return null;
 }
 console.log(l,f(0n,l,8-l),calls);
}
```

Observed call counts in order: 155, 1545, 10663, 31926, 74558, 134251, 1814, 150961, 63793. No probability model or numerical tolerance enters.

Archive lenses: [shared-budget phase erasure](https://github.com/eliottcassidy2000/math/commit/2826d4ed8c50d90eb80557a7895e8a646777a83f) tracks which windows share a budget; [hidden-length partial spread](https://github.com/eliottcassidy2000/math/commit/f83eaf137cd4c4ddcefec54772469dd9850d662d) separates size bounds from overlap realizability; and [four-port marginal trades](https://github.com/eliottcassidy2000/math/commit/9376f1cfad825debf435fc1761bee5cf18483b37) illustrate why separate coordinate totals need not retain the joint incidence.
