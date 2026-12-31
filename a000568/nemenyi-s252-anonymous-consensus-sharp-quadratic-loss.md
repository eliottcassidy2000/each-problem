# S252: consensus ranking loses a quadratic amount under independent anonymization

Actual source: [S252 coding_applications_s252.py and log](https://github.com/eliottcassidy2000/math/commit/5a0aa55b1398f14c9efe2abd014948ec08386812). The script prints proposed application code and product specifications; it is not a tested toolkit. Two claims need repair: a Hamilton path satisfies consecutive comparisons, not all pairwise comparisons; and unmarked metagraph distance collapses ALL total rankings to one transitive isomorphism class. A Fréchet mean of their individually anonymized classes is always trivial. The lost cost has an exact sharp quadratic bound.

## The sharp three-ballot loss

For three total rankings of the SAME named n items, let K be the minimum sum of Kendall distances from a candidate common total ranking to the three ballots. M=binom(n,2). Independently anonymizing each ballot into the ordinary tournament metagraph always gives optimum zero. Yet
```
K <= floor(4M/3),
```
and this bound is attained for every n=3^d, d>=1. For every n there exist profiles with K>=4M/3-O(n log n), so the loss is asymptotically sharp at all sizes.

Upper bound: choose one of the three input ballots uniformly as the candidate. At a unanimous pair its cost is zero. At a 2:1 split the mean cost is (1+1+2)/3=4/3. Sum over pairs; one ballot realizes at most the expectation. This requires actual shared item labels.

Construction: start with three one-site ballots. Replace a site by three equal groups of size t, and on the group names take cyclic shifts ABC, BCA, CAB. Inside each group use the previous three ballots, consistently tied to the three respective voters. At every pair of distinct sites exactly two voters agree one way and one the other: the first distinct ternary digit settles the split. The majority tournament is the lexicographic power of the directed triangle.

For any common order, its cost at a split pair is 1 if it agrees with the majority, 2 if it disagrees. Thus K=M+minimum feedback arc count of the majority tournament. Let f_d be that minimum for n=3^d. With t=3^(d-1), any order pays at least f_(d-1) in each group. For every triple consisting of one vertex in each group, at least one of the cross-group arcs is backward. There are t^3 such triples; a backward cross edge lies in exactly t of them. Therefore at least t² cross arcs must be backward. A group-contiguous order achieves exactly t², and each group can be ordered optimally. Hence f_d=3 f_(d-1)+t², yielding f_d=n(n-1)/6=M/3. This realizes K=4M/3 exactly. In particular independent quotienting loses 4,48,468,... at n=3,9,27,... whereas each vote alone has H=1 and every score/triangle-count statistic of a total ranking agrees.

For arbitrary n, split recursively into balanced groups with sizes a,b,c differing by at most one (allow empty groups only at n<=2, where two rankings can be in one direction and one in the other). Carry out the same cyclic shifts. The cross cost is exactly ab+bc+ca+min(ab,bc,ca): counting triples lower-bounds backward cross arcs by abc/max(a,b,c), and a contiguous group order attains it. The gap from 4/3 of cross-pair count is (ab+bc+ca)/3-min(ab,bc,ca)=O(n). Summing over each depth of the balanced recursion gives O(n log n); all leaf gaps total O(n). This is not a claim of exact maximum at every n.

## Correct quotient and dynamic programming

The right anonymous object for consensus is the JOINT tuple of rankings modulo a *single simultaneous* site permutation, not the product of independently collapsed classes. Common relabeling preserves every named disagreement and the optimal cost. In general for k ballots define w_ij to be the number preferring i before j. A proposed order incurs sum_(i before j) w_ji. Its optimum is the exact weighted feedback-arc problem. It can be computed by the subset recurrence
```
C(empty)=0,
C(S)=min_(v in S) [C(S-v)+sum_(u in S-v) w_vu].
```
The append-last step counts exactly the disagreements between v and all earlier items; precompute the subset sums for each v, then O(n 2^n) arithmetic for DP (and predecessor pointers). The weighted matrix is a complete sufficient statistic for this objective; pairwise anonymous class distances are not. This is the literal optimization problem, not a claim that metagraph distance improves on ordinary feedback arc cost or a general PTAS.

Two additional application corrections:
- The H count tests only adjacent positions, not all comparisons. The directed triangle has H=3 and no total order satisfying every pair. For a transitive tournament the unique Hamilton path is its unique valid total order, so the H=1 criterion is useful but its general interpretation must be precise.
- A neutral arc in the unmarked graph need not be dispensable to a named ranking: on a transitive tournament the neutral edits are precisely its n-1 immediately adjacent comparisons, and reversing each swaps the two named neighboring items in the unique valid ranking. Every such edit changes the named result by one Kendall unit. Long-range arc impacts on H do not equal information bits; a comparison's answer has at most one binary bit even if the H count changes greatly.

## Exact checks

Fixing the first ballot to identity loses no generality by common relabeling. Enumerating both other ballots and every candidate order gives these exact worst-case values:
|n|normalized ballot profiles|max K|floor(4M/3)|
|--:|--:|--:|--:|
|2|4|1|1|
|3|36|4|4|
|4|576|7|8|
|5|14400|13|13|

Replay (mask bits encode inversions of the literal pair labels):
```python
from itertools import permutations,combinations
for n in range(2,6):
    edges=list(combinations(range(n),2))
    def mask(p):
        pos={x:i for i,x in enumerate(p)}
        return sum((pos[i]>pos[j])<<b for b,(i,j) in enumerate(edges))
    P=[mask(p) for p in permutations(range(n))]
    K=max(min(c.bit_count()+(c^a).bit_count()+(c^b).bit_count() for c in P) for a in P for b in P)
    print(n,len(P)**2,K)
```
The 15,016 checks are actual common-label profiles, not a census of individual tournament classes.

Archive connections: [triangular marked incidence](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [named degree versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), and [oriented block shuffles](https://github.com/eliottcassidy2000/math/commit/d1060649fc18cde951d480c5a8f62e1e398fdda3). As with the [marked ternary orbit law](https://github.com/eliottcassidy2000/each-problem/commit/6fe3f08cfed76b6ef5b3744d7234e12cfc01cd5e) and the [shared-triple packing covariance](https://github.com/eliottcassidy2000/each-problem/commit/c240764328db0df92dc985e7c9f926340033091f), independent quotienting destroys joint physical information. Here the loss is quantitative and the 3-ary lexicographic recursion attains the bound. No Chan–Pak, general consensus complexity, or absolute ranking-quality theorem is claimed.