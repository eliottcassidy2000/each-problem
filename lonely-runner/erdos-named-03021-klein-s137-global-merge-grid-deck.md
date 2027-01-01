# S137 transfer 739: the global marked merge-grid deck by a max-count zeta transform

Source logical index 3021, klein:2026-07-05:S137, [close-out](https://github.com/eliottcassidy2000/math/commit/9217d623d1740f190dc8e38594022d7801f46d68) and [LRCMergeGridAttainment.lean](https://github.com/eliottcassidy2000/math/blob/9217d623d1740f190dc8e38594022d7801f46d68/04-computation/lean/TournamentH7/TournamentH7/LRCMergeGridAttainment.lean), actual proof read through EOF. Its distance-to-integer toolkit and infinite-fiber limit extract opposite signed binders at a global optimum below 1/2. This is an independent mathematical extension, not a new Lean kernel replay. The [S4 local deletion peak polynomial](https://github.com/eliottcassidy2000/each-problem/commit/9bbe81a6faf3ef2b5228db81759dd91b467ce6c6) explicitly left global deduplication open.

## The exact all-card global compiler

Let V be a finite named family of n positive integer speeds. For each nonempty card R of labels define M(R)=max_t min_{i in R} ||v_i t|| on R/Z. Let G be the set of DISTINCT reduced rational times in [0,1) of the form m/(v_i+v_j), i=j allowed, computed ONCE for V. Every global maximizer for every card belongs to G: its height is positive (small positive t), and if below 1/2, in a neighborhood where nonactive sites stay strictly above it, there must be active slopes of both signs, else moving in one direction increases the minimum. Equal heights with opposite signs give (v_i+v_j)t integral. At 1/2 any active peak gives 2v_i t integral. Thus the local argument classifies ALL maximizing times, not just a selected maximizer.

For each t in G, sort the distinct positive height levels h of the named distances at t, and let U(t,h)={i: ||v_i t||>=h}. Insert an entry (h,1,t,den(t)) into bucket U(t,h). Combine entries with associative commutative operation:

* Keep the entry of larger h.
* At equal h add counts, take the smaller time, and take the smaller reduced denominator (these two minimizers need not describe the same time).
* The empty entry is neutral.

For each bucket U keep only its combined entry A[U]. Now do the ordinary supersets zeta butterfly with this operation instead of addition. For each bit i and each mask R not containing i, replace A[R] by A[R] combined with A[R union {i}]. Empty card is not needed.

**Theorem.** For each nonempty R, the output is exactly (M(R), number of distinct global maximizing times modulo 1, earliest maximizing time, smallest witness denominator). In particular it counts global maximizers, not merely local-peak incidences and not unreduced pair-grid representations. The entire deck requires O(|G| n log n + n 2^n) rational comparisons/updates, O(|G|+2^n+n) storage, apart from generation/deduplication of G. Direct repeated card scans use up to |G| n 2^n operations. All counts may be arbitrary precision; the bound is arithmetic, not bit complexity.

Proof: every entry surviving the zeta sweep comes from a bucket containing R. For fixed t, the largest emitted h with R subset U(t,h) is precisely min_{i in R} ||v_i t|| if this is positive. EXACTLY ONE entry for that t can have that height because equal levels are grouped before insertion. Therefore maximizing globally and counting ties once is exact. At an elementary butterfly stage, the aggregated original buckets on the two sides differ in the current bit and form disjoint sets. By induction no insertion gets duplicated by the transform even though the operation is not idempotent. Taking minima over ties preserves the two further registers. This also proves all-card optimal-count polynomial sum_{R nonempty} count(R) X^{n-|R|} and any filtered sum over cards whose M equals a specified bound.

Optional precise strengthening: replace count 1 by a weight w(t) in any additive commutative monoid, e.g. a unit vector indexed by reduced denominator or a signed weight. The same proof reads the full optimal-denominator histogram or weighted maximizing-time distribution. The grouping before insertion remains essential; summing once per active pair instead counts pair multiplicities, not times. For all-card argmax lists use disjoint unions, with output-sensitive storage. A list of attained times for all cards can of course be exponentially large.

## Replay

Four parents, direct independently formed grid per nonempty named card versus single-parent transform:
- 1..14: 242 distinct times, 2,197 positive level insertions, 16,383 cards.
- 2,5,...,23: 326 times, 1,857 insertions, 255 cards.
- 3,6,...,24: 240 times, 1,221 insertions, 255 cards.
- 1,2,3,5,8,13,21,34,55: 804 times, 5,853 insertions, 511 cards.
All 17,404 comparisons agree on heights, multiplicities, earliest times and least denominators. The largest multiplicities for the four parents are respectively 14,23,24,55. For 1..14, cards {14} and {7,14} both have multiplicity 14 at their respective (different) global heights, so the count alone is not a height read.

Executable bounded integer replay (all intermediate products safe in these given test bounds; use BigInt for unbounded integers):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const grid=V=>{const M=new Map();for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let d=V[i]+V[j];for(let a=0;a<d;a++){let g=gcd(a,d);M.set(`${a/g}/${d/g}`,[a/g,d/g])}}return [...M.values()]};
const merge=(x,y)=>{if(!x)return y;if(!y)return x;let c=x.h*y.q-y.h*x.q;if(c>0)return x;if(c<0)return y;let e=x.a*y.d-y.a*x.d;return{h:x.h,q:x.q,c:x.c+y.c,a:e<=0?x.a:y.a,d:e<=0?x.d:y.d,minq:Math.min(x.minq,y.minq)}};
const dist=(v,a,q)=>{let r=v*a%q;return Math.min(r,q-r)};
function run(V){let G=grid(V),n=V.length,N=1<<n,D=Array(N).fill(null),ins=0;for(let [a,q] of G){let order=V.map((v,i)=>[dist(v,a,q),i]).sort((x,y)=>y[0]-x[0]);let m=0;for(let i=0;i<n;){let h=order[i][0];do{m|=1<<order[i++][1]}while(i<n&&order[i][0]===h);if(h>0){D[m]=merge(D[m],{h,q,c:1,a,d:q,minq:q});ins++}}}for(let b=0;b<n;b++)for(let m=1;m<N;m++)if(!(m>>b&1))D[m]=merge(D[m],D[m|1<<b]);let tests=0,maxc=0;for(let m=1;m<N;m++){let U=V.filter((v,i)=>m>>i&1),r=null;for(let [a,q] of grid(U)){let h=Math.min(...U.map(v=>dist(v,a,q)));r=merge(r,{h,q,c:1,a,d:q,minq:q})}let x=D[m];if(x.h*r.q!==r.h*x.q||x.c!==r.c||x.minq!==r.minq||x.a*r.d!==r.a*x.d)throw Error(JSON.stringify({V,m,x,r}));tests++;maxc=Math.max(maxc,x.c)}return{grid:G.length,ins,tests,maxc}}
for(const V of [Array.from({length:14},(_,i)=>i+1),[2,5,8,11,14,17,20,23],[3,6,9,12,15,18,21,24],[1,2,3,5,8,13,21,34,55]]) console.log(run(V));
```

Three fresh archive mechanisms (not claims of equivalence):
- [Six-site max-plus equality language](https://github.com/eliottcassidy2000/math/commit/9fd58192a0524fc2cd22cd364c6228e4a65e38d3): zero-slack transition paths, analogous to retaining ties rather than only maximum value.
- [Three-gap Gilbreath max-plus height screen](https://github.com/eliottcassidy2000/math/commit/15c68948b98e6543df86a0d02a0c08299e1ec679): distinct cap/parity tracks transport simultaneously; here every card shares one finite grid and named superset transport.
- [Two-sided stable bridge range law](https://github.com/eliottcassidy2000/math/commit/758388fb0bf78ad847a3cc361a72f9ff31dcba10): marked/unmarked ranges have different prefactors even with shared decay; analogous reason to keep the optimal multiplicity separately from M.

Peer connection: [opposite-edge phase correction](https://github.com/eliottcassidy2000/each-problem/commit/893e69b1c31656709a24094b2f103a200ca07f62) shows why naïve aggregation of merely cyclic labels changes under reversal. Here the full named safe mask is used and the cardinality tie statistic is permutation-invariant, whereas the actual maximizing card family is equivariant. If one wants a phase or signed-pair ledger, one may add marked weights to distinct time entries; one must not replace equal-level groups by an arbitrarily ordered list of binders.

This is an exact finite global deck compiler, not an unbounded speed compression, a resolution of LRC14, or a proof of Chan–Pak. The next genuine question is a small certificate of all extremal cards at a fixed height without materializing 2^n masks.
