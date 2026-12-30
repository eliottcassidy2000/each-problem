# Saturated disjoint packing extends fourteen-runner exact height to 75

2026-12-30. Extends the [disjoint-branch height-70 proof](https://github.com/eliottcassidy2000/each-problem/commit/92812df70f0271a73cb5562c1d5b93ed5bb67922).

**Finite theorem:** every 13 distinct positive integer speeds in [1,75] admit a rational time with denominator at most 150 at which all thirteen distances to the nearest integer are at least 1/14. This result does not address unrestricted speed heights.

The exact danger-mask generation and disjoint first-selected-branch partition are as in the earlier proof. For each reduced a/q≤1/2 with 2≤q≤2B, mark v if 14 min(av mod q,q−av mod q)<q. A no-witness bank is a hitting set for the resulting masks. Delete supersets; it is enough to show the hitting number exceeds 13.

## New saturation pruning

At any residual state, let U consist of unhit masks restricted to speeds still permitted, and k be the remaining selection budget. Greedily scan by ascending current cardinality and choose pairwise disjoint masks P1,…,Pj. The earlier test rejects j>k.

If **j=k**, any size-at-most-k extension must select exactly one speed from each P_i and none outside the union P. Consequently:
1. Restrict all residual masks to P, and repeat the search at the same budget if anything shrank.
2. If a branch selects b∈P_i, exclude every other bit in P_i from downstream unhit masks, in addition to the bits of the earlier sibling branches.

These are necessary conditions for an extension, not assumptions about an optimal packing. Whenever the same-budget operation is used, at least one mask strictly shrinks; all other recursive calls reduce the budget. Hence the recursion terminates. As before, empty residual masks reject, singleton masks force a choice, and a smallest-mask branch is exhaustive by partitioning according to the first selected bit. No memoization is used.

## Exact diagnostics

| Height B | distinct masks | minimal masks | calls | packing rejections | forced singleton calls | saturation restrictions |
|---:|---:|---:|---:|---:|---:|---:|
|70|1895|718|302423|75942|139137|43594|
|75|2174|823|521460|137297|232449|77330|

Both return false, with zero empty-mask rejections. Height 70 was also independently replayed by the earlier algorithm without saturation. A failed search is an exact certificate that every 13-bank at the stated height has an unhit danger mask, i.e. a closed lonely witness.

## Standalone JavaScript replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
// Exact popcount (each converted 32-bit chunk is an exact Number).
const pc=x=>{
  x-=x>>>1&0x55555555;
  x=(x&0x33333333)+(x>>>2&0x33333333);
  return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24;
};
const pop=x=>{let p=0;while(x){p+=pc(Number(x&0xffffffffn));x>>=32n;}return p;};
function certify(B) {
  const raw=new Set();
  for(let q=2;q<=2*B;q++) for(let a=1;2*a<=q;a++) if(gcd(a,q)===1) {
    let m=0n;
    for(let v=1;v<=B;v++) {
      const r=(v*a)%q;
      if(14*Math.min(r,q-r)<q)m|=1n<<BigInt(v-1);
    }
    raw.add(m);
  }
  const M=[];
  for(const [m] of [...raw].map(m=>[m,pop(m)]).sort((a,b)=>a[1]-b[1]))
    if(!M.some(x=>(x&m)===x)) M.push(m);
  let calls=0,packPrune=0,noChoice=0,forced=0,saturated=0;
  function dfs(U,k) {
    calls++;
    if(!U.length)return true;
    if(k===0)return false;
    let bins=[],min=100,minEdge=null;
    for(const m of U) {
      if(!m){noChoice++;return false;}
      const s=pop(m);
      (bins[s]??=[]).push(m);
      if(s<min){min=s;minEdge=m;}
    }
    if(min===1) {
      forced++;
      return dfs(U.filter(m=>!(m&minEdge)),k-1);
    }
    let pack=0n,P=[];
    for(const bin of bins)if(bin)for(const m of bin)if(!(m&pack)) {
      pack|=m;
      P.push(m);
      if(P.length>k){packPrune++;return false;}
    }
    if(P.length===k&&U.some(m=>(m&pack)!==m)) {
      saturated++;
      return dfs(U.map(m=>m&pack),k);
    }
    let bits=[],z=minEdge;
    while(z) {
      const b=z&-z;z^=b;
      let score=0;
      for(const m of U)if(m&b)score++;
      bits.push([b,score]);
    }
    bits.sort((a,b)=>b[1]-a[1]);
    let excl=0n;
    for(const [b] of bits) {
      let ex=excl;
      if(P.length===k) {
        const group=P.find(m=>m&b);
        if(group)ex|=group^b;
      }
      let next=[];
      for(const m of U)if(!(m&b))next.push(m&~ex);
      if(dfs(next,k-1))return true;
      excl|=b;
    }
    return false;
  }
  const yes=dfs(M,13);
  return {B,raw:raw.size,minimal:M.length,yes,calls,packPrune,noChoice,forced,saturated};
}
const r=certify(75);
console.log(r);
if(r.yes||r.raw!==2174||r.minimal!==823||r.calls!==521460||
   r.packPrune!==137297||r.noChoice!==0||r.forced!==232449||
   r.saturated!==77330)throw Error("certificate mismatch");
```

Masks and modular phase tests are exact. The arithmetic integers in the displayed phase test remain far below 2^53 at the stated bound. The proof does not depend on any conjectural spectral relation, prime coverage, or continuum-to-finite reduction beyond the explicit implication from an unhit mask.