# A hitting-set certificate for fourteen runners with speed height at most 50

2026-12-30. **Finite, exact theorem.** Every bank of 13 distinct positive integer speeds in [1,50] admits a time t=a/q, with q≤100, at which each distance to the nearest integer is at least 1/14. This is a bounded-height result, not the unrestricted fourteen-runner conjecture. The argument tests rational times and proves a covering impossibility without enumerating all 13-subsets.

## Exact reduction

For a rational t=a/q with gcd(a,q)=1 and 0<a≤q/2, define the danger mask D(t) on the labeled speed universe 1..B by placing speed v in D(t) exactly when

    14 min((av mod q), q−(av mod q)) < q.

The strict inequality is essential: equality is a valid closed lonely witness. Reflection t↦1−t preserves the mask. Generate all masks for 2≤q≤2B and 1≤a≤floor(q/2), retaining only distinct masks. Any bank S with no witness in this grid must hit every mask, i.e. S∩D(t)≠∅ for all t. Conversely, any unhit mask gives a direct witness. Thus showing the hitting number exceeds 13 suffices. No claim about continuous maxima is needed.

Delete every mask containing another retained mask (hitting the smaller makes the larger redundant). Sort remaining masks in increasing cardinality, preserving generation order for ties. At a DFS node S of already chosen speeds with remaining budget k=13−|S|:

1. Form the unhit masks U. If U is empty, a hitting bank of size at most 13 has been found. If k=0 and U is nonempty, no extension exists.
2. Greedily scan U, take any mask disjoint from all previously taken ones, and count the resulting packing. If its size exceeds k, no extension can hit all of them: each requires a different new speed. This is a one-sided lower bound, so optimal packing is not needed.
3. Otherwise branch over every speed in a smallest unhit mask. Every possible extension must contain at least one of these speeds. The order of branches (decreasing number of unhit masks the speed hits) affects performance, not correctness.
4. Memoize failed S. This is valid because k is determined by the number of chosen speeds, and U is a deterministic function of S.

All masks are exact BigInt bitsets; av≤B² and q≤2B in the stated half-grid, so the residue calculations are exact integer Numbers at B≤50. The DFS is exhaustive by the branch invariant and the valid disjoint packing bound. A failed search proves there is no hitting bank of size at most 13, hence every such bank has a closed lonely witness among the generated rational times.

## Exact census

The following are replayed diagnostics (calls include memo hits; packing prunes count first visits only).

| B | distinct masks | inclusion-minimal masks | DFS calls | packing prunes |
|---:|---:|---:|---:|---:|
|35|454|155|3673|2187|
|40|604|216|51896|34082|
|45|774|280|147798|102319|
|50|962|343|494720|363893|

The B=50 minimal mask cardinality histogram is 3:3, 4:12, 5:49, 6:207, 7:72. The search fails in each case. In particular B=50 alone implies the entire smaller height sector.

## Standalone exact replay

Run this JavaScript with an ordinary engine supporting BigInt. It uses neither external packages nor floating-point phase approximations.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>{let s=0;while(x){x&=x-1n;s++;}return s;};
function certify(B) {
  const raw=new Map();
  for(let q=2;q<=2*B;q++) for(let a=1;2*a<=q;a++) if(gcd(a,q)===1) {
    let m=0n;
    for(let v=1;v<=B;v++) {
      const r=(v*a)%q;
      if(14*Math.min(r,q-r)<q) m|=1n<<BigInt(v-1);
    }
    if(!raw.has(m)) raw.set(m,[a,q]);
  }
  const masks=[...raw.keys()].map(m=>[m,pop(m)]).sort((a,b)=>a[1]-b[1]);
  const minimal=[];
  for(const [m] of masks)
    if(!minimal.some(x=>(x&m)===x)) minimal.push(m);
  const memo=new Set();
  let calls=0,prunes=0;
  function dfs(S,k) {
    calls++;
    if(memo.has(S)) return false;
    const U=[];
    for(const m of minimal) if(!(m&S)) U.push(m);
    if(!U.length) return true;
    if(k===0) return false;
    let P=0n,cnt=0;
    for(const m of U) if(!(m&P)) {
      P|=m;
      if(++cnt>k){prunes++;memo.add(S);return false;}
    }
    let choices=U[0],bits=[];
    while(choices) {
      const bit=choices&-choices;
      choices^=bit;
      let score=0;
      for(const m of U) if(m&bit) score++;
      bits.push([bit,score]);
    }
    bits.sort((a,b)=>b[1]-a[1]);
    for(const [bit] of bits) if(dfs(S|bit,k-1)) return true;
    memo.add(S);
    return false;
  }
  const yes=dfs(0n,13);
  const hist={};
  for(const m of minimal) hist[pop(m)]=(hist[pop(m)]||0)+1;
  return {B,raw:raw.size,minimal:minimal.length,hist,yes,calls,prunes};
}
const r=certify(50);
console.log(r);
if(r.yes||r.raw!==962||r.minimal!==343||r.calls!==494720||
   r.prunes!==363893||JSON.stringify(r.hist)!=='{"3":3,"4":12,"5":49,"6":207,"7":72}')
  throw Error("certificate mismatch");
```

The exact hazard hypergraph is an observer-specific finite representation. It does not assert that a bounded family of rational queries works for arbitrarily high speeds: every fixed finite query family can be blocked by appropriate divisibility choices. Nor does it provide a finite bound on arbitrary primitive banks. The speed cap, threshold 1/14, and rational denominator cap 100 are explicit aspects of this theorem.