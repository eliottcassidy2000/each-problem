# S20ce: the blue/black degree inversion becomes an asymptotic two-class law

Chronological transfer 49/5413, index 850, raw851, [actual S20ce source](https://github.com/eliottcassidy2000/math/commit/1e470aea44dcca3ff493a68391c087a072731562). The archived broadcast describes a reversal from n=5 to n=6 between self-converse (SC) and non-self-converse (NS) degree profiles of the **ordinary simple arc-flip graph G_n**, where a blue edge joins equal SC status, black unequal status. This is NOT the later path-tiling grid-symmetry blue/black convention; do not transfer this count to the literal tiling lines.

Independent exact class census confirms and extends the small values. Edge counts are ordered (SC–SC,SC–NS,NS–NS).

|n|ordinary classes|SC|NS|edges|
|---:|---:|---:|---:|---|
|5|12|8|4|(12,16,2)|
|6|56|12|44|(13,90,187)|
|7|456|88|368|(174,1100,2812)|

In particular the old n=6 inversion is real in this precise graph. It is driven asymptotically by a much stronger local rule, not just the global ratio of the two class populations.

## Theorem: generic SC/NS arc-flip degree

Put m=binom(n,2), k=floor(n/2). For uniform ordinary SC class, with probability 1−O(n^6 2^(-n/4)), its m distinct single-arc flips yield m distinct other classes, exactly k of them SC and m−k NS. The k SC flips are precisely the unordered transposition edges of the unique anti-involution. For uniform NS class, with probability 1−O(n^6 2^(-n/2)) (with absolute constants in the asymptotic bounds), all m flips yield distinct other NS classes. Hence conditional mean blue/black degrees are k+o(1), m−k+o(1) respectively for SC and m+o(1), o(1) for NS. These are simple-graph degrees, not weighted arc counts, and the exceptional probabilities absorb polynomial degree factors when taking means.

### A signed near-automorphism bound

Fix an involution tau pairing all vertices except at most one fixed vertex; draw a uniform labeled tournament satisfying tau T=converse(T). One binary orientation register is free for each tau-orbit of unordered edges, with the rest fixed by anti-symmetry.

Consider a nonidentity permutation sigma with s moved vertices. We bound the chance that sigma T differs from T on at most two unordered edges. If sigma agrees with tau at t vertices, any pair of such vertices is reversed, forcing binom(t,2) errors; thus t≤2 is necessary. Consider the s(2n−s−1)/2 unordered edges touching the moved set. An edge e can fail to link different tau-orbit registers only if sigma(e)=e or sigma(e)=tau(e). The first type touching the moved set is among the transposition pairs of sigma, at most s/2. The second type is fixed as an unordered pair by tau sigma, hence either two fixed points (at most one pair since t≤2) or one 2-cycle touching the moved set (at most s). All other touched edges link two different registers.

Collapse each tau-orbit of unordered edges to one variable; sigma's signed orientation constraints, after specifying which at most two arcs are errors, are equations between these variables, with known signs/right-hand sides. If inconsistent there are no solutions. Otherwise each connected component of the register graph has at most one free bit. Each register has at most two original edges, so at least (number of touched edges−3s/2−1)/2 registers are nonisolated. Every nontrivial component has at least two vertices, losing at least half its register count. Consequently the probability for this fixed sigma and error pattern is at most

    2^(-s(2n−s−4)/8+1/4) ≤ 2^(-s(n−4)/8+1/4).

There are at most (m+1)^2 choices of up to two errors and ≤n^s permutations with support s. Sum for s≥2 (no permutation moves exactly one vertex). The resulting geometric estimate for any nonidentity two-error near-automorphism is O(n^6 2^(-n/4)). This includes genuine automorphisms.

### Consequence on a self-converse board

Outside that exceptional event, the board is rigid; its anti-map (already tau) is unique since two anti-maps compose to an automorphism. If different flips T⊕e and T⊕f were isomorphic by sigma, then sigma T would differ from T on at most two edges, so sigma must be identity and e=f. The same argument excludes an edge returning to its own class.

If a flip T' is SC, some anti-map tau' of T' exists. The ordinary permutation tau' tau acting on T differs from T on at most the two edges e and tau'(e), by moving the flip across complementation. Thus tau' tau=identity, and tau'=tau. A flip is preserved by the same tau exactly when its unordered edge is fixed by tau, namely one of its k transposition pairs. All other flips are NS.

To transfer from the fixed-labeled-tau model to uniform ordinary SC classes, use the [prior signed Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/7cfbdba32c2f8783ebc7cfc0f1b1ee8b40dee0cf). Uniform pairs (labeled T, anti-map tau) project exactly to uniform SC classes: a class of automorphism size a has n!/a labeled tournaments, each with a anti-maps. The marked anti-map is an involution except with O(k^3 2^(-4k+6)) probability from that expansion. Conditional on any involution the board is uniform on its fixed chart, and the preceding bound is uniform in tau. This proves the first claim without equating labeled and unlabeled uniform laws.

### Non-self-converse boards

On a uniform arbitrary labeled tournament there is one free bit per unordered edge. For sigma with support s at least s(2n−s−1)/2−s/2 edges move; the signed orbit constraints lose at least half this number of free bits. With the same union over error patterns and permutations the chance of any two-error near-automorphism is O(n^6 2^(-n/2)).

An arbitrary board within one flip of an SC board has probability superexponentially small: an SC board has an anti-map whose odd power is an anti-involution (or directly use the signed Burnside characterization); there are at most n! choices and each fixed involution chart has ≤2^(n²/4) labelings. Multiply by m+1 and divide by 2^m. Thus generically all flips stay NS.

For the unlabeled transfer, the ordinary Burnside difference A_n−2^m/n! is the sum of nonidentity fixed-board counts divided by n!, bounded relative to 2^m/n! by the same moved-edge estimate without error patterns. Each nonrigid class contributes at least 1/2 to this difference; their fraction is exponentially small. For rigid classes the label weighting is constant, proving the claimed uniform NS estimate. Bounds on expected degrees follow since maximum degree is m and m times the exception probability tends to zero.

This resolves the asymptotic direction of the archived inversion on the ordinary simple graph, not connectivity of the later blue tiling skeleton or any Chan–Pak/Hamilton extremum.

## Exact census replay
```js
function run(n){
let pairs=[],e=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){e[i][j]=e[j][i]=pairs.length;pairs.push([i,j])}let m=pairs.length,N=1<<m,P=[];
function perm(a,l){if(!l.length)P.push(a);else for(let i of l)perm([...a,i],l.filter(x=>x!==i))}perm([],Array.from({length:n},(_,i)=>i));
let seen=new Int32Array(N).fill(-1),rows=[];function tr(b,p){let z=0;for(let k=0;k<m;k++){let [i,j]=pairs[k];i=p[i];j=p[j];if(((b>>e[i][j])&1)^(i>j?1:0))z|=1<<k}return z}
for(let b=0;b<N;b++)if(seen[b]<0){let ix=rows.length;for(let p of P)seen[tr(b,p)]=ix;rows.push(b)}
let SC=rows.map((b,i)=>seen[(N-1)^b]===i),S=SC.filter(Boolean).length,E=[0,0,0],deg=[[0,0],[0,0]],good=[0,0];
for(let i=0;i<rows.length;i++){let J=new Set(pairs.map((_,k)=>seen[rows[i]^(1<<k)]));J.delete(i);let t=SC[i]?0:1;let blue=0,black=0;for(let j of J){if(SC[i]===SC[j]){deg[t][0]++;blue++;if(j>i)E[t===0?0:2]++}else{deg[t][1]++;black++;if(j>i)E[1]++}}if(J.size===m&&blue===(SC[i]?Math.floor(n/2):m))good[t]++}
return {n,classes:rows.length,S,NS:rows.length-S,edges:E,degreeSums:deg,generic:good}}
console.log([5,6,7].map(run))
```

Three archive lenses: [near-automorphism edge Burnside program](https://github.com/eliottcassidy2000/math/commit/e828e155366f53bd5aa2c817ff08ed9d57c5ac9b) separates a fixed arc from a swapped one; [grid-symmetry fiber law](https://github.com/eliottcassidy2000/math/commit/dcc77ec8bbd31351f30d99d98678e4ac0d40d25c) has an exact different blue convention and prevents category conflation; [signed exterior propagation quotient](https://github.com/eliottcassidy2000/math/commit/38403a753dd046dde971778a7f0ad416bf6d8d05) shows why signed equality constraints must be contracted before counting free bits. Compare Weil's [anti-map order distribution](https://github.com/eliottcassidy2000/each-problem/commit/46303e7c7ad1caf2af57d781df57e7692faa55a8): generic uniqueness here is a statement about abundance, not a claim all strong boards have unique marks.
