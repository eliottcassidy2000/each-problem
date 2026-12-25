# A literal bijection for the corrected succession identity, with a ternary walk inside it

Cycle pass 567, index 303: [Kind-Pasteur S108d](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723). The historical source asks for a bijective argument for the anti-succession weighted identity. Its proposed independent spectator tags fail from n=8. The following is a concrete reversible combinatorial algorithm for the **correct** even-run identity, not just an inclusion-exclusion evaluation. Its running time can genuinely be exponential even on isolated pairs.

## Two finite sets and the bijection

Let a bond i denote the unordered adjacent-value pair {i,i+1}. A displayed bond in a permutation is forward or backward according to the order of its two entries. A decorated permutation is (π,M) with M any subset of its displayed bonds. Give it sign (−1)^(number of marked backward bonds). Define two sign-reversing involutions (fixed points retain their sign):

* A: if any backward succession is displayed, toggle its smallest value-label bond in M, leaving π unchanged. This is an involution. Its fixed points P are precisely anti-succession-free permutations with any selected subset of forward successions. All positive, |P|=D_n(2).
* B: find the leftmost by value label maximal consecutive run in M of odd edge length. Those marked bonds must form a contiguous increasing or decreasing block of π; reverse the entire block, leaving M unchanged. This is an involution since the run label and its length do not change; it toggles an odd number of marked orientations. Its fixed points Q have all marked runs of even edge length, including empty M, hence all positive.

Starting at a P-object, repeatedly apply B, then A, then B, then A, stopping if B fixes the current object. Reverse this procedure from a Q-object (start A, alternate with B) to recover the P-object. For proof of termination and invertibility, form the finite undirected graph with one edge for each nonfixed A or B pair, preserving parallel edges if they occur. Every vertex has degree at most two, edges alternate on nontrivial components, and signs alternate along every edge. A non-common P fixed point is an endpoint with positive sign and a B edge. Its component is a path, not a cycle. The other endpoint cannot be a P-only endpoint: then the path would start and end with B edges, have odd length and end negative. It must be a Q-only endpoint. Common fixed points are mapped to themselves. Consequently this really is a bijection P↔Q (the involution principle), no probabilistic approximation.

Count Q by total even marked length 2k. Contract the chosen runs, leaving n−2k ordered value blocks. Choose c nontrivial blocks among these, split k into c positive parts (half-run lengths), independently orient each nontrivial block (two choices), then permute the blocks. This gives

D_n(2)=n!+Σ_(1≤2k<n)(n−2k)! Σ_(1≤c≤k) 2^c binom(k−1,c−1)binom(n−2k,c).

The n! baseline consists exactly of the **Q side's** empty mark permutations, including those having backward successions; it need not be an empty-mark object on P. At n=8, k=3, the correct numerator contribution before (n−2k)! is 12, not the false 16. Thus the grand identity over independent spectator tags cannot follow from a bijection preserving cardinality.

## The ternary path obstruction to fast replay

Take n=2k, π the identity, and mark the k mutually disjoint bonds (0,1),(2,3),...,(2k−2,2k−1). Treat these pairs as physical blocks in their original order. On the alternating involution walk the blocks never leave that order, and no backward cross-block succession is possible (the next block always has larger labels). A never toggles a cross-block bond; B only acts on a marked pair. Each pair is thus in one of three states: forward-marked (0), backward-marked (1), backward-unmarked (2). The A edge is 1↔2, the B edge 0↔1; each acts on the least eligible pair. The fourth possible state, forward-unmarked, is never entered on this component.

Starting at 0^k, the walk traces all 3^k ternary states once, ending at 2^k, with exactly 3^k−1 involution steps. Induct on k: with the suffix frozen, the first pair goes 0→1→2; the next move is B on the suffix. It then goes 2→1→0, and the next move is A on the suffix. Group the walk into those alternating three-state sweeps. The suffix follows precisely the length-(3^(k−1)−1) walk with first move B; each suffix state is visited in one triple, so the result is the reflected ternary Gray path. The base k=1 is immediate. The endpoint is the permutation reversing each pair but with empty marks. This is an exponential example for the literal algorithm, not a lower bound on the complexity of every bijection. In particular the simple pair example makes clear why cancellation giving a short formula need not give a short reversible path.

## Exact replay

Enumerated all P objects for n=1,...,8: 57,231 bijection outputs, no duplicates; path length histogram [{"n":1,"hist":{"0":1},"max":0},{"n":2,"hist":{"0":1,"2":1},"max":2},{"n":3,"hist":{"0":4,"2":4},"max":2},{"n":4,"hist":{"0":15,"2":15,"8":2},"max":8},{"n":5,"hist":{"0":68,"2":72,"8":18},"max":8},{"n":6,"hist":{"0":379,"2":413,"8":130,"26":6},"max":26},{"n":7,"hist":{"0":2514,"2":2756,"8":984,"26":96},"max":26},{"n":8,"hist":{"0":19313,"2":21133,"8":8160,"26":1122,"80":24},"max":80}], including the 2,8,26,80 step worst witnesses in the independent-pair subfamilies. Observed path lengths through eight all have form 3^j−1, but no general claim about this support or maximum path length is made beyond the proved pair family.

```js
function displayed(p){
 const position=[];p.forEach((v,i)=>position[v]=i);
 let plus=0,minus=0;
 for(let i=0;i<p.length-1;i++){
  if(position[i+1]===position[i]+1)plus|=1<<i;
  else if(position[i+1]===position[i]-1)minus|=1<<i;
 }
 return [plus,minus];
}
function B(p,m){
 for(let i=0;i<p.length-1;){
  if(!(m>>i&1)){i++;continue}
  let j=i;while(j<p.length-1&&(m>>j&1))j++;
  if((j-i)%2){
   const l=Math.min(p.indexOf(i),p.indexOf(j)),r=Math.max(p.indexOf(i),p.indexOf(j));
   return [...p.slice(0,l),...p.slice(l,r+1).reverse(),...p.slice(r+1)];
  }
  i=j;
 }
 return null;
}
function bijection(p,m){
 while(true){
  const q=B(p,m);if(!q)return [p,m];
  p=q;const [,minus]=displayed(p);
  if(!minus)throw Error("negative fixed point");
  m^=minus&-minus;
 }
}
```
For enumeration through n=8 ordinary masks suffice; the proof is all n and the finite replay does not require further guessing.

## Archive and peer links

* [Sign-reversing tournament involution as a repo-wide engine](https://github.com/eliottcassidy2000/math/blob/5c9ce40740d34fd7534b33acb3b862b01ed566ae/07-reflections/the-sign-reversing-tournament-involution-as-a-repo-wide-engine-macmini-S159.md) uses named 3-cycle reversals to preserve scores while cancelling signs; here a marked odd run reversal preserves the bond set instead.
* [Signed linear extensions and perfect domino matching](https://github.com/eliottcassidy2000/math/blob/5c9ce40740d34fd7534b33acb3b862b01ed566ae/research/littlewood-crypto210-prime-block-tree-index-and-even-leading-coefficients.md) isolates an even-block cancellation rather than a scalar spectator tag.
* [Reflected ternary Farey prefix code](https://github.com/eliottcassidy2000/math/commit/893e418291c7d165b4e278922cb541ceb4e6d47e) is a different ternary reflected carrier; this path realizes a literal ternary traversal by two partial switch operations.
* The peer's [seven-lag permutation recurrence](https://github.com/eliottcassidy2000/each-problem/commit/6868e5c2065ba8a36ed0057b1a62cd2e6fc8fa2d) computes the same count without replaying this exponential alternating path. The [growing-tilt mark law](https://github.com/eliottcassidy2000/each-problem/commit/9f04f6d2eb2501a03b3b36e6f86599d53bec6933) makes selected forward marks physically meaningful before cancellation; the even-block image here gives a different measure.

Next: characterize alternating path lengths outside isolated-pair stocks, or give a direct shortcut to the Q endpoint. No unrestricted Hamilton spectrum, extremizer, or Collatz conclusion.
