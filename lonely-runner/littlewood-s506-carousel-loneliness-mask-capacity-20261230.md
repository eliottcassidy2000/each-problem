# S506: exact loneliness-mask capacity inside one named regular tournament cell

Source [S506 H-as-loneliness reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/h-as-loneliness-meter-s506.md) and [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59137). The manifest's record commit is titled the later gauge lab (processed as a separate packet); this named session specifically distinguishes global H from local marked loneliness. The new result quantifies the entire lost local mask, even given the full named half-turn tournament, not merely H.

## All masks in the regular circular cell

Let n≥3 be odd, take n named distinct circular positions in cyclic order 0,...,n−1, and threshold 1/n. A vertex is locally lonely iff both adjacent clockwise gaps are at least 1/n: the nearest point is one of the two cyclic neighbors. Let S denote the set of **nonlonely** vertices, the union of endpoints of the edges whose gap is strictly below 1/n.

**Theorem.** Inside the single open named carousel tournament cell containing equally spaced n-gon positions, one can realize S if and only if its binary cyclic mask has no isolated 1. This includes empty and full S. Every such S can be realized arbitrarily close to the equally spaced point, even by positive distinct integer runner speeds at a common rational time and stationary runner 0, with primitive speed gcd. In particular, holding every tournament arrow fixed, the number of locally lonely vertices can be any of 0,1,...,n−2,n but never n−1.

Proof necessity: any nonlonely vertex touches a short gap, and the other endpoint is then also nonlonely. Hence each 1 of S has a neighboring 1.

For sufficiency, when S is nonempty and proper, mark precisely those cyclic edges with both endpoints in S. The no-isolated-1 condition ensures that their endpoint union is S. At least one edge is marked and at least one unmarked. If S is the entire cycle mark all but one edge, whose endpoint union is again S; if S is empty use equal gaps. In the nonempty case let e be the number marked, 0<e<n. Assign gaps
```
g_i = 1/n − δ(n−e)  on marked edges,
g_i = 1/n + δ e     otherwise.
```
For sufficiently small positive δ they are all positive and sum exactly to 1. Exactly the marked gap edges are short. Partial sums give ordered circular positions as close to equal spacing as desired. Because odd n has no antipodal or collision tie at equal spacing, all pairwise half-turn signs are constant in an open neighborhood. Thus the entire named carousel is unchanged, including the stationary label 0. This is a constructive exact mask classification, not a probabilistic correlation.

To realize as integer-speed phases, for nonempty S choose rational positions in the same open inequalities with a common prime denominator p sufficiently large (by rounding the distinct positive positions to multiples of 1/p). All desired comparisons are strict, so sufficiently fine rounding preserves them. Set the first moving speed to a_1∈{1,...,p−1}, and another to a_2+kp. Choose k by CRT so that no prime divisor of a_1 divides a_2+kp (p is coprime to a_1), and increase k by a multiple of their product to ensure distinct speeds. Other speeds are the remaining distinct positive residues. Their phase at t=1/p is unchanged, and gcd of the first two is 1. For empty S the initial segment speeds at t=1/n already give the primitive equal-spacing row. Hence this is an actual family of rational runner-clock snapshots, not merely arbitrary Euclidean positions. It does not require different times in the same speed row.

The possible nonlonely cardinalities are 0,2,3,...,n: take any consecutive run of k vertices for 2≤k<n, or the whole cycle for k=n. This proves the cardinality assertion.

## Exact information price

The number M_n of attainable named masks is the number of cyclic binary words of length n with no substring 010 (cyclically). For n≥3 this is the trace of the n-th power of the pair-state transition matrix in order 00,01,10,11:
```
T = [[1,1,0,0],
     [0,0,0,1],
     [1,1,0,0],
     [0,0,1,1]].
```
A closed walk records the cyclic word with its fixed starting label, and vice versa. The characteristic polynomial is x(x³−2x²+x−1), so for n≥4,
```
M_n = 2 M_(n−1) − M_(n−2) + M_(n−3),
M_1=2, M_2=2, M_3=5.
```
The matrix is irreducible with a self-loop and Perron growth base λ, the largest positive root of λ(λ−1)^2=1, approximately 1.75488. Therefore log₂ M_n=n log₂ λ+O(1) ≈0.811n, and any exact encoding of the marked local loneliness mask *in addition to the full named regular half-turn tournament* needs at least ceil(log₂ M_n) further bits in the worst case. The natural actual gap mask of n binary bits is within a constant factor of this information-theoretic lower bound. This does not claim that all masks are equally probable, or that the bit bound is a lower bound on any proof of LRC.

Exact enumeration of all cyclic words for n=3..17 agreed with the matrix recurrence. At odd n=3,5,7,9,11,13,15,17 the counts are 5,17,51,158,486,1497,4610,14197, requiring 3,5,6,8,9,11,13,14 bits respectively. The same H value holds throughout the corresponding named cell, so H alone cannot recover even one of these masks in general.

## Connections

- [S505 invisible collision H plateau](https://github.com/eliottcassidy2000/each-problem/commit/090ac46ad6121b97270d1a993be4ae08097027c7) separates named arcs from coarse H; the present obstruction is stronger in a different direction, because even all named arcs are preserved while the local gap mask varies exponentially.
- [S500 homometric wall register](https://github.com/eliottcassidy2000/each-problem/commit/7b06b021f2ed36892084f8416f1530ea3a4ce80c) gave a different loss under unmarked projection. Here no unmarking at all is needed to lose the threshold mask.
- [S494 independent Fibonacci supports](https://github.com/eliottcassidy2000/each-problem/commit/54369c830edc4a16e91300c932ea2d6e2d637927) forbids adjacent occupied positions; the current cyclic grammar instead forbids *isolated* occupied positions, yielding a cubic rather than quadratic growth law. The different local rule changes the true capacity.
- [S502b two-clock alignment](https://github.com/eliottcassidy2000/each-problem/commit/2111a42b500976ce518ea27dd25880fd4e28e744) explicitly preserves local threshold data, a necessary addition to half-turn phase. The present sharp cell capacity explains why.

No unrestricted Lonely Runner or fixed-speed-row trajectory theorem follows. The precise result is loss of threshold information by a named half-turn tournament at rational realizable snapshots, even in its regular cell.
