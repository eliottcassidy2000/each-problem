# Exact all-order Hamilton mean of the staircase apex flip

Transfer 1189. [S20cv](https://github.com/eliottcassidy2000/math/commit/d9ef415cf122c0d7f15f39006b35f83ef0681fac) glues two endpoint-deleted staircase charts and measures the apex effect. Fix a directed Hamilton spine on n vertices (all other arcs uniform independent). Let H_+ and H_- be Hamilton-path counts when the apex closes, respectively does not close, the specified spine into a directed Hamilton cycle. This concerns the same physical spine, not mere existence of some Hamilton cycle. We derive the exact conditional expectation gap:

[
\mathbb E H_+-\mathbb E H_- =
2^{2-n}\sum_{1\le j<n/2}\sum_{r=1}^{\min(j,n-2j)}
\frac{2j}{r}\binom{j-1}{r-1}\binom{n-2j-1}{r-1}2^r(n-2j)!.
]

Every term is positive; in particular conditioning on closure increases the mean by at least 8(n−2)!/2^(n−1) for every n≥3. No individual monotonicity claim follows.

## Proof
For any ordered Hamilton permutation, a required random edge contributes probability 1/2. A required forced edge contributes (1+sign)/2, where sign is +1 for agreement and −1 for reversal. Expand the product over selected forced adjacency requirements. For a proper subset of the edges of the underlying forced cycle, the specified undirected edges form disjoint path runs. If a run has odd length, its two traversal orientations cancel after summing over all permutation orders. If the run has even length both contributions are +1 in the closed orientation. The number of orders is (n−k)! after contracting k edges, and the run sign sum contributes 2^r for r runs. The full cycle subset cannot be contained in a Hamilton path, so is omitted.

The two apex conditions agree on subsets avoiding the apex; on subsets containing it their signs are opposite. Therefore only proper subsets containing the apex and having entirely even-length runs contribute, with an extra factor 2. For k=2j selected edges and r runs, the even positive run lengths have binom(j−1,r−1) choices, their positive gap lengths have binom(n−2j−1,r−1) choices. Marking a run start accounts for factor n/r to count the circular binary patterns. A fixed apex belongs to fraction 2j/n of them by rotational symmetry (this counts subsets, not isomorphism classes). The product yields the formula. The case of a single two-edge run containing the apex has two placements, each signs factor 2; it gives the stated lower bound.

## Exact evaluations
n, numerator, denominator of mean gap:
3 | 2 | 1
4 | 2 | 1
5 | 4 | 1
6 | 8 | 1
7 | 159 | 8
8 | 465 | 8
9 | 3179 | 16
10 | 6223 | 8
11 | 439829 | 128
12 | 2164417 | 128
13 | 11742429 | 128
14 | 17406351 | 32

At n=7 independent path-fixed tiling census (complete 7-class table with Hamilton DP once per class) gives conditional totals 1788416 and 1462784 over 16384 tilings each, means 109.15625 and 89.28125, gap 159/8. This confirms the source's small-order observations and the all-order expression without relying on an endpoint-deletion scalar recursion. When n=8 the predicted mean gap is 465/8. The entire conditional Hamilton distribution still requires more than the mean.

## Three archive lenses
- [Level-five coercive wall and triple beat](https://github.com/eliottcassidy2000/math/commit/65fce245e24af18eceaabaae20c84c8bce267a86): separate the constructive positive terms from the discarded inadmissible patterns.
- [Witness G2 formalization audit](https://github.com/eliottcassidy2000/math/commit/513b549ad479c5e21ffd15da4056fb81355f088c): a finite partial union bound is not a theorem about all orders; here an exact path-run expansion supplies that missing step.
- [Farey floor bypasses extremal conjecture](https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a): one positive family of terms suffices for a uniform lower bound without identifying an individual extremal board.
- Ramanujan's joint record clocks separate literal mutually exclusive marks before taking a limit; the physical apex mark must remain fixed until subtracting the two conditional means, otherwise the cancellation disappears. This is a path-fixed random ensemble result, not a Chan–Pak proof and not an exact Hamilton-height spectrum theorem.
