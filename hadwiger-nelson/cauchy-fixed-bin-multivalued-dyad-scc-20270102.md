# Fixed-bin multivalued circular dyads are an SCC constraint problem

**Scope.** A finite bank of *named angle occurrences*, not a claim that each pipe type in the manuscript occurs at only one angle. Pinned [band.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/band.rs) defines Dyads.mat as a twelve-bit gap support for each ordered pipe pair; its bell press checks sumset compatibility at mandatory tips. A pipe row is not itself a named single occurrence. This result complements the singleton-grid lemma and does not assert physical realization of a Voice, Stage, or colored cover.

Normalize angles into units of pi/3. Write angle x_r=b_r+f_r modulo 6, with b_r in {0,...,5}, 0<=f_r<1. Fix root x_0=0 and one gap code from root to each other named angle. This fixes b_r and whether f_r is zero or positive. For the pair r,s the three possible codes are
```
2(b_s-b_r)-1   if f_s<f_r
2(b_s-b_r)     if f_s=f_r
2(b_s-b_r)+1   if f_s>f_r
```
modulo 12. Intersect with both ordered masks (reversing the second). If an angle has zero fraction, its comparison with every positive fraction is fixed. Check all pairs involving a zero and reject if any are incompatible.

For the remaining positive fractions, let M_rs be any nonempty subset of {<,=,>} for f_r versus f_s. Build a directed graph of weak constraints: r->s if > is absent (f_r<=f_s), s->r if < is absent. For every pair disallowing equality mark that pair unequal. Reject any empty mask.

**Criterion.** The fixed-root-bin assignment admits angles if and only if no unequal pair lies in one strongly connected component of the weak graph.

Necessity follows by chaining weak inequalities around directed cycles. For sufficiency, condense SCCs into a DAG, give its k vertices distinct fractional ranks 1/(k+1),...,k/(k+1) in any topological order. Every weak constraint holds, unequal pairs are in different SCCs, and every equality-only pair is in one SCC by its two arcs. Those conditions impose exactly the original masks: excluding an order creates the corresponding weak inequality and excluding equality creates the unequal flag. Therefore every allowed row has a simultaneous realization.

This uses O(t²) time in a dense t-angle bank, including building and checking SCCs. It handles arbitrary multivalued gap masks at fixed choices of the root gaps. Trying the at most 12^(t-1) root choices gives a complete finite angular feasibility search for arbitrary named-occurrence masks, with a 6t equally spaced grid (k<=t-1). This replaces an independent choice among 12 codes for every pair, but is not a polynomial-time algorithm without fixed root bins.

There need not be a small literal union of total preorders: choose t-1 positive angles in the same root bin and give each pair exactly the two strict order codes. Every permutation is a valid chart and no two give the same singleton chart, so all (t-1)! total orders occur. Yet precisely this bank has a compact SCC/inequality representation. The minimum number of distinct positive ranks in arbitrary allowed masks is not necessarily the number of SCCs: for masks allowing < or > only along edges of an arbitrary graph, and all comparisons on nonedges, the minimum ranks is the graph chromatic number. This is an obstruction to an exact minimum-rank compression, not a statement about the special physical masks.

## Exhaustive check

For four named positive fractions there are 75 total preorders, obtained by assigning each fraction one of four ranks and deduplicating comparisons. For all 7^6=117649 nonempty masks on the six pairs, direct matching of the 75 charts and the SCC criterion agree; 71254 banks feasible. Replay:

```js
const pair=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pair.push([i,j]);
const codes=[];
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)
for(let c=1;c<=4;c++)for(let d=1;d<=4;d++){
  const ar=[a,b,c,d];
  codes.push(pair.map(([i,j])=>ar[i]<ar[j]?1:ar[i]===ar[j]?2:4));
}
const uniq=[...new Map(codes.map(x=>[x.join(","),x])).values()];
let checks=0, feasible=0;
for(let z=0;z<7**6;z++){
  let t=z;
  const masks=pair.map(()=>{let v=t%7+1;t=Math.floor(t/7);return v});
  const brute=uniq.some(a=>a.every((v,i)=>masks[i]&v));
  let R=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j)),neq=[];
  pair.forEach(([i,j],p)=>{
    const a=masks[p];
    if(!(a&4))R[i][j]=true;
    if(!(a&1))R[j][i]=true;
    if(!(a&2))neq.push([i,j]);
  });
  for(let k=0;k<4;k++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)
    R[i][j]||=R[i][k]&&R[k][j];
  const ok=!neq.some(([i,j])=>R[i][j]&&R[j][i]);
  if(ok!==brute)throw Error("mismatch");
  checks++;feasible+=ok;
}
console.log(checks,feasible,uniq.length);
```

Source use: the actual Voice press union is a safe local screen for pipe support, and may include distinct physical occurrences of the same pipe. Applying the SCC test to one selected angle per pipe would impose a new unsupported identification. Apply it only on named occurrences or after proving a single-occurrence section. No SAT replay and no metric constraint follows from these ordinal ranks.
