# Disjoint-branch hitting-set certificate extends fourteen-runner height to 70

2026-12-30. Extends the [height-50 exact danger-mask certificate](https://github.com/eliottcassidy2000/each-problem/commit/6504817f982dc718f7e8fd81b7a82a74e3bd5083).

**Theorem.** For every 13 distinct positive integer speeds in [1,70], some rational time of denominator at most 140 gives all thirteen runner-observer distances at least 1/14. This is a finite-height theorem only.

## Exact reduction and more efficient exhaustive search

For a universe of speeds 1..B and reduced time a/q≤1/2, use the strict danger set
```
D(a/q) = { v : 14 min(av mod q, q−(av mod q)) < q }.
```
Generate 2≤q≤2B and 1≤a≤floor(q/2), gcd(a,q)=1. Retain distinct masks and delete all strict supersets of other retained masks. A bank with no witness in this grid must hit all these sets. It suffices to rule out a hitting set of size at most thirteen.

The optimized DFS maintains a family U of unhit masks, **restricted to available speeds**. Its remaining budget k counts unchosen speeds. At each node:
* If U is empty, a hitting set is found; if k=0 and U is nonempty, fail. If a restricted mask is empty, fail as well.
* A singleton mask forces its unique speed; remove every mask hit by that speed, reduce budget by one.
* Greedily pack pairwise disjoint masks in order of current size. If there are more than k, fail: an extension needs at least one distinct speed from each.
* Otherwise choose a smallest mask M with ordered bits b1,…,bs. Branch on the **first selected bit** bj of M: select it, delete the masks it hits, and remove all b1,…,b_(j−1) from every unhit mask. Every extension of the current node has a unique first selected bit, so branches are exhaustive and disjoint. This restriction permits much stronger downstream singleton and packing tests than the earlier search, and no memo table is needed.

Each pruning step follows from a necessary condition for a size-k hitting extension. Every branch lowers k; forced selection does likewise. The finite search therefore exactly proves nonexistence of a hitting bank whenever the root fails.

## Reproduced frontier

| B | distinct masks | minimal masks | DFS calls | packing prunes | forced singletons |
|---:|---:|---:|---:|---:|---:|
|55|1157|425|49456|34520|1453|
|60|1383|519|96399|69470|2576|
|65|1643|611|222860|167326|3267|
|70|1895|718|594552|453289|8821|

Every search returns false; no hitting bank of size thirteen exists. The B70 certificate proves the claimed theorem by returning an unhit actual rational-time danger mask for every 13-subset.

## Standalone replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>{let s=0;while(x){x&=x-1n;s++;}return s;};
function certify(B) {
  const raw=new Set();
  for(let q=2;q<=2*B;q++) for(let a=1;2*a<=q;a++) if(gcd(a,q)===1) {
    let m=0n;
    for(let v=1;v<=B;v++) {
      const r=(v*a)%q;
      if(14*Math.min(r,q-r)<q) m|=1n<<BigInt(v-1);
    }
    raw.add(m);
  }
  const M=[];
  for(const [m] of [...raw].map(m=>[m,pop(m)]).sort((a,b)=>a[1]-b[1]))
    if(!M.some(x=>(x&m)===x)) M.push(m);
  let calls=0,packPrune=0,noChoice=0,forced=0;
  function dfs(U,k) {
    calls++;
    if(!U.length) return true;
    if(k===0) return false;
    const bins=[];
    let min=Infinity,minEdge=null;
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
    let pack=0n,count=0;
    for(const bin of bins) if(bin) for(const m of bin) if(!(m&pack)) {
      pack|=m;
      if(++count>k){packPrune++;return false;}
    }
    const bits=[];
    let z=minEdge;
    while(z) {
      const b=z&-z;
      z^=b;
      let score=0;
      for(const m of U) if(m&b) score++;
      bits.push([b,score]);
    }
    bits.sort((a,b)=>b[1]-a[1]);
    let excl=0n;
    for(const [b] of bits) {
      const next=[];
      for(const m of U) if(!(m&b)) next.push(m&~excl);
      if(dfs(next,k-1)) return true;
      excl|=b;
    }
    return false;
  }
  const yes=dfs(M,13);
  return {B,raw:raw.size,minimal:M.length,yes,calls,packPrune,noChoice,forced};
}
const r=certify(70);
console.log(r);
if(r.yes||r.raw!==1895||r.minimal!==718||r.calls!==594552||
  r.packPrune!==453289||r.noChoice!==0||r.forced!==8821)
  throw Error("certificate mismatch");
```

All phase tests use exact integer arithmetic, and masks use BigInt. No continuous maximizer theorem, unproved independence condition, or extrapolation beyond the speed cap is invoked.