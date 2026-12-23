# S20ap: exact optimal random-spine insertion and query-vs-time tradeoff

Chronological lap 4/5413, reconciled index805/raw806, kind-pasteur:2026-03-22:S20ap. [Pinned source](https://github.com/eliottcassidy2000/math/commit/d674becc8282ccae4ac5691794c49a1f30360f63). It benchmarks several algorithms. Correction: its triangle-count formula C(n,3)−Σ binom(s_i,2) is O(n) *from supplied scores*, but its actual adjacency-array implementation reads O(n²) entries; an input representation distinction. Its binary path insertion is valid even when the comparisons along an old path are nonmonotone. This note proves exact bounds for that constructive routine and its sampling law, and separates the source's broad staircase scheduling heuristic (already refuted for true H in [S20an](https://github.com/eliottcassidy2000/each-problem/commit/743a5b7c0f6c598e5be9cc42bd2798f4d5c7de98)).

## 1. A genuinely logarithmic insertion in an arbitrary tournament

An old directed Hamilton path is p_1,...,p_m and a new vertex x is given. Write b_i=1 if p_i→x, else0; sentinel b_0=1,b_(m+1)=0. A gap i between p_i,p_(i+1) is admissible exactly when b_i=1,b_(i+1)=0 (sentinels allow insertion at either end). There is always at least one such transition. Query b_j for an interior j of a bracket [l,r] with b_l=1,b_r=0; replace l by j if b_j=1, otherwise r by j. This keeps an admissible transition bracket and never needs the entire bit string monotone. Balanced subdivision yields a gap with at most ceil(log2(m+1)) fresh queries. Conversely for the m+1 monotone bit strings 1^i0^(m−i), each has one unique admissible gap, so any correct decision tree must have ≥m+1 leaves. The bound is exact for worst-case insertion with a fixed old path.

Building the full path by successive insertions from one vertex uses at most Σ_(j=2)^n ceil(log2 j) comparisons. The worst-case query order is Θ(n log n), since on transitive tournaments valid Hamilton path is the unique sorted order (n! possibilities). This is an orientation-oracle statement; reading the full given adjacency matrix is quadratic input time. Ordinary list insertions can take linear time despite logarithmic comparison count. An order-maintenance balanced binary tree storing the current path in its in-order sequence achieves O(log n) per step by descending on the same orientation test, inserting in the reached gap and balancing by rotations that preserve in-order order. The neighboring signs are guaranteed by the final bracket; the comparator is not assumed transitive. Hence O(n log n) time with random-access orientation oracle, not O(n²) mandatory.

## 2. Exact optimal expected comparisons under uniform fresh orientations

Now fix the old path and assume b_1,...,b_m are independent uniform bits, as occurs when adding a previously untouched vertex to a uniform random labeled tournament. Any deterministic correct algorithm can drop redundant rereads; every live branch therefore has probability 1/2 for each answer. Its full binary decision tree must have at least L=m+1 leaves by the same monotone witnesses. Every leaf at depth d has mass 2^-d, hence expected query count is the entropy of that physical leaf law.

Among full binary trees with L leaves, the **minimum** expected fair depth is e_L=2−2^(2−L), attained by a comb (e_1=0). Induction: for a split a+b=L, 1+(e_a+e_b)/2=3−2^(1−a)−2^(1−b), minimized when one child has a=1 or b=1, since the sum of exponentials is convex. Extra leaves can only raise the lower bound. Sequential scan from the first path site stops at the first zero; it realizes exactly the comb, using one query when x beats p_1, etc., and always valid. Its expected cost is exactly 2−2^(1−m). This is a minimum for the stated one-insertion task, not a claim of exact minimum over arbitrary global path algorithms. Randomized strategies are mixtures of deterministic trees, so cannot improve it.

Over n vertices the sequential insertion algorithm has exact expected total 2n−4+2^(2−n) fresh comparisons. It always has a valid directed path at each stage; the worst case remains quadratic. Hybrid: for the first r=ceil(2 log2 log2 n) sites of any insertion (or fewer if the path shorter), scan forward; if no zero has appeared, binary search the surviving bracket. For long paths the chance of the expensive branch is 2^-r and its extra depth≤ceil(log2 n). Therefore worst-case O(n log n) and expected ≤2n+O(n/log n) fresh arc probes in the uniform unconditioned ensemble. Use an order-maintenance tree with iterators to scanning sites if time matters. The bound is on physical probes, not on score computation or any compressed oracle.

## 3. Exact hard-cap tradeoff and the gap measure

For depth cap D, at least L leaves are required and feasible iff L≤2^D. Define e(L,D)=∞ if L>2^D, e(1,D)=0, and otherwise
    e(L,D)=1+min_{1≤a<L, a,L−a≤2^(D−1)}
                    (e(a,D−1)+e(L−a,D−1))/2.
This is exact: every binary tree with L ordered leaves corresponds to a bracket algorithm, querying the boundary whose number of left gap leaves is a, then descending into the chosen appropriate bracket. Every general successful query tree has at least L leaves and can be pruned to exactly L for the lower bound; pruning decreases expected depth. No monotonic input assumption enters the upper algorithm. In particular this DP yields the exact expected-vs-worst Pareto table. The unconstrained comb calculation is the closed form when D≥L−1. We do not claim a closed form for intermediate D.

There is an explicit **physical-vs-uniform-gap** distinction. A comb's L distinct gap outputs have probabilities 1/2,1/4,...,2^(−(L−2)),2^(−(L−1)),2^(−(L−1)). For L≥3 set r=floor(log2 L). The overlap of this law with uniform distinct gaps is exactly
    1−TV = r/L+2^(−r).
It tends to zero, despite exactly the same attainable gap labels. For L=2 both laws agree. With a balanced depth r/r+1 tree, leaf masses are 2^(−r) or 2^(−r−1) with respective counts 2^(r+1)−L and 2L−2^(r+1). Its TV from uniform is (2^(r+1)−L)(L−2^r)/(L2^r)≤3−2√2, zero on powers of two. This comparison holds for the exact same underlying uniform orientation ensemble, differing only by chosen search tree. Optimizing expected probe count does not optimize uniformity of the named output position.

## 4. Verification and connections

Exhaustively check every string of lengths1..14. Midpoint bracket insertion always finds a transition and its largest depth is ceil(log2(m+1)); sequential's exact total cost agrees with the formula. The small decision-tree DP agrees with the comb when D=m. Reproducible code:
```js
let cases=0;
for(let m=1;m<=14;m++){
 let B=2**m,sum=0,max=0;
 for(let x=0;x<B;x++){
  let read=i=>i===0?1:i===m+1?0:(x>>(i-1))&1,l=0,r=m+1,q=0;
  while(r-l>1){let j=Math.floor((l+r)/2);if(read(j))l=j;else r=j;q++}
  if(read(l)!==1||read(r)!==0)throw Error("gap");max=Math.max(max,q);
  let i=1;while(i<=m&&read(i))i++;sum+=Math.min(i,m);cases++
 }
 if(max!==Math.ceil(Math.log2(m+1))||sum!==2*B-2)throw Error("cost")
}
console.log(cases)
```
32,766 literal bit strings.

Three prior topics: [Moore affine graph spines](https://github.com/eliottcassidy2000/math/commit/5c11c801aa85cdbea41910ffb8930baa08d1f3b0) need a different explicit graph-contact ordering (general graph insertion does not have tournament completeness); [pinned Hamilton spine spectator degree](https://github.com/eliottcassidy2000/math/commit/d3390b55d99cbb178a8cf1fb299aa70086a5c5f8) illustrates that a spine mark changes the algebraic object, and here the mark is acquired by a quantified query procedure; [silent twin flips and spine fraction](https://github.com/eliottcassidy2000/math/commit/423bf22d59217464f0ee4024f4953468ce77d291) already distinguishes uniform tournaments from uniform path-framed tilings. Our insertion sampler has yet another distribution over marked paths; no claim it samples them uniformly. Peer [Littlewood S201 hyperbolic address census](https://github.com/eliottcassidy2000/each-problem/commit/9b8c6fde80aecbaf37ca6464ab6152c234c5aa7e) motivates pricing the exact address measure before conflating distinct outputs.

Next: characterize optimal depth-capped tree policies explicitly, then ask whether a deterministic Hamilton-spine chooser can debias a desired path-pointed ensemble. No exact Hamilton-count or Chan–Pak completion asserted.
