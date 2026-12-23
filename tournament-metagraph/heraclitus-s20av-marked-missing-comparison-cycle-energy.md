# S20av: marked missing-comparison energy and sharp identifiability

Historical source: [S20av](https://github.com/eliottcassidy2000/math/commit/b852a5d02198ab1188c41377d368abab78b7a3e0), actual `04-computation/pairwise_compress.py`. The CLI advertises arbitrary comparison data, but its parser replaces (0,0) and (1,1) by index-favored tournament arcs before computing scores. It also claims cycle structure is lost, although the *number* of directed triangles is exactly score-determined. Previous S20at/au repaired genuine tournament score realization, not missing-data uncertainty.

## 1. Exact conditional energy

Keep the unknown unordered pairs as an undirected simple graph U on n named sites; all other arcs are fixed. A double observation needs an explicit conflict policy: here it is marked unknown, not assumed to be a fair bit by evidence. Under the stated model of independent fair missing orientations, write b_i = known outdegree + deg_U(i)/2, B the signed vertex-edge incidence matrix (arbitrarily orient each unknown edge), and x_e independent signs. Then score vector s=b+Bx/2. If C denotes directed three-cycle count (one per cyclic triple), then

    C = binom(n,3) + binom(n,2)/2 - ||s||²/2
    E C = binom(n,3)+binom(n,2)/2-||b||²/2-|U|/4.
    Var C = (1/4) Σ_{ij∈U}(b_i−b_j)² + (1/16) Σ_i binom(deg_U(i),2).

Proof: every transitive triple has a unique source, so its count is Σ binom(s_i,2). Expand the square; distinct linear monomials and quadratic monomials in independent signs are orthogonal. A single edge has incidence norm²=2, and a pair of distinct columns has inner product ±1 precisely at a common endpoint, otherwise zero. This yields both formulas. In particular the cycle count is uniquely determined by the observed arcs iff U is a matching AND b_i=b_j on each missing edge. This is an exact criterion for *all* completions, not a confidence heuristic.

The index-favored imputation has bias relative to the conditional mean exactly
    −(bᵀ B x)/2 − (1/4) Σ_{e<f} (B_e·B_f)x_e x_f.
Under no known arcs it gives a transitive completion C=0 while E C=binom(n,3)/4, so apparent transitivity is entirely manufactured.

## 2. Exact observed-energy gain and extremal tails

For a fixed set Q⊂U of queries, reduction in expected squared Bayes error is
    (1/4) Σ_{ij∈Q}(b_i−b_j)² + (1/16) Σ_i binom(deg_Q(i),2).
Only monomials supported entirely inside Q survive conditional expectation. This supplies exact local scoring without reading the full set of orientations. A next adaptive query uv has conditional gain (current b_u−b_v)²/4, where known observations are moved into the fixed part. With an initially blank board, one query reveals no cycle-count energy, two adjacent queries reveal 1/16, and disjoint queries reveal none. For a fixed k≤n−1, the maximum gain from k queries of a blank board is binom(k,2)/16 because each pair of queried edges can contribute at most once, attained by a star (or a triangle when k=3). This is only a variance/mean observer, not a deterministic tail distribution.

The exact *maximum* feasible cycle count, without enumerating completions, is a convex-cost integral flow: place one unit at each unknown-edge node and send it to one endpoint; if vertex i receives t units, charge ((knownwins_i+t)²−knownwins_i²). Use parallel capacity-one sink arcs of increasing costs 2knownwins_i+2j−1 for j=1..deg_U(i). Min-cost flow minimizes ||s||² and therefore maximizes C; conversely every integral feasible assignment corresponds to a literal orientation. Thus the high-cycle tail is impossible above this sharp support endpoint, with no probability assumption. This does not compute the entire distribution or its lower endpoint by the same convex minimization.

## 3. Exact controls

Enumerated every ternary partial comparison pattern (unknown, lower-index wins, higher-index wins) on labeled orders 2..5: 59,808 patterns. For every pattern, enumerated all missing-bit completions and checked mean and variance in eighth-integer units. Replay:
```js
for(let n=2;n<=5;n++){const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const m=E.length;for(let z=0;z<3**m;z++){let q=z,b=Array(n).fill(0),D=Array(n).fill(0),U=[];for(let [i,j] of E){let r=q%3;q=Math.floor(q/3);if(r===0){U.push([i,j]);D[i]++;D[j]++}else b[r===1?i:j]+=2}b=b.map((x,i)=>x+D[i]);const mu8=8*n*(n-1)*(n-2)/6+4*m-b.reduce((s,x)=>s+x*x,0)-2*U.length;const vv16=U.reduce((s,[i,j])=>s+(b[i]-b[j])**2,0)+D.reduce((s,x)=>s+x*(x-1)/2,0);let s1=0,s2=0;for(let w=0;w<1<<U.length;w++){let B=b.slice();U.forEach(([i,j],k)=>{let t=w>>k&1?1:-1;B[i]+=t;B[j]-=t});let c8=8*n*(n-1)*(n-2)/6+4*m-B.reduce((s,x)=>s+x*x,0);s1+=c8;s2+=c8*c8}let N=1<<U.length;if(s1!==N*mu8||s2!==N*(mu8*mu8+4*vv16))throw Error("fail")}}
```

## 4. Cross-session and peer mechanisms

[THM-081 cycle-Walsh formula](https://github.com/eliottcassidy2000/math/blob/b78999b710f29aeafab9c361bbf552c98da8f04f/01-canon/theorems/THM-081-walsh-cycle-formula.md) is the exact degree-two starting point; conditioning exposes the linear terms that vanish in a completely fair board. [Session211 arithmetic comparison-defect conservation](https://github.com/eliottcassidy2000/math/blob/b78999b710f29aeafab9c361bbf552c98da8f04f/session211/arithmetic-cover-bridge/PROOF.md) warns that a gate or an imputation cannot repair the underlying missing/double observation; our model explicitly marks the defect. [THM-4115 ear-cut variance](https://github.com/eliottcassidy2000/math/blob/b78999b710f29aeafab9c361bbf552c98da8f04f/05-knowledge/results/tournament_ear_cut_walsh_variance_thm4115.out) retains the quadratic energy but loses image support; convex flow here recovers one sharp endpoint because the objective is the score square, not Hamilton path count. Euclid's [S25 resonance majorant](https://github.com/eliottcassidy2000/each-problem/commit/f8eba38eb48dd1154cba38569da35e0edc68cccb) asks for an early high-energy-tail certificate. Here one has an exact extremum and query-energy formula for a different quadratic carrier; no transfer of the probability tail bound to the harmonic kernel is asserted. Hardy's [critical triangle detection](https://github.com/eliottcassidy2000/each-problem/commit/f23227f18295bd2f5326896a652718201cf289d8) observes induced vertices rather than arcs; the exact blank-board query gain separates the two resource models.

Scope: exact on marked independent fair completions, and deterministic maximum for arbitrary marked completions. Not a claim that nonrandom observed comparisons are unbiased.
