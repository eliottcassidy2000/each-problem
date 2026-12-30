# S470: exact inverse and sevenfold enumeration of generic circular pressure forests

Source [S470](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59403-L59413), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-pairwise-distance-tournaments-s470.md). The strict blocker-pressure graph is always a forest by [combined S461-S470 transfer](https://github.com/eliottcassidy2000/each-problem/commit/3b3b69a884beabc5ad10e6b3d01c4f0fed2115cd). Here is the exact stronger inverse on a circle with fixed cyclic site order and generic distance data (all pair distances distinct). This follows the peer's generic Euclidean inverse question, but imposes the physical circle geometry.

## Classification

For n>=3, a named outward pressure forest is realizable in that cyclic order iff:
- Its components are consecutive paths, each containing at least two sites, with an arbitrary designated root on each path.
- Not all roots are left endpoints of their respective clockwise component paths, and not all are right endpoints.

A connected forest is necessarily an outward path rooted at an internal site. In particular a generic circle cannot realize general branching Euclidean pressure trees.

Proof. Let g_i be the distinct positive cyclic gaps. Each nearest neighbor is adjacent, and a gap has no nearest-pointer edge across it exactly when it is a strict local maximum among neighboring gaps (the k=1 gap cut law). Between such maxima the gaps strictly fall to one strict local minimum and then rise, identifying the unique mutual nearest pair. All components are consecutive paths of at least two vertices; generic distances give a strict pressure orientation of the mutual pair (second-neighbor distances of the two endpoints differ), so pressure retains precisely those edges. The pressure root is one endpoint of the mutual pair, namely whose other adjacent gap is smaller, as proved in the prior transfer.

For each component denote its left and right cut gap lengths by L,R. If rooted at the left endpoint, the first internal gap must be the mutual minimum, and the left cut must be smaller than the next interior gap (or than the right cut for a two-site component). Since the remaining gaps rise toward the right cut, this forces L<R. Symmetrically a right-end root forces R<L. Interior roots impose no required relative cut ordering. If all roots are left endpoints or all right endpoints, these cut inequalities form a strict circular cycle, impossible.

Conversely, any root assignment satisfying the stated condition gives an acyclic system of inequalities on cut gaps: the constraint graph is a ring with each edge either left-to-right, right-to-left, or omitted. This also handles the one- and two-component cases directly (a single cut cannot be strictly unequal to itself; two cuts may have opposite constraints). Choose distinct cut lengths satisfying the inequalities. For a left-end-root component choose the first interior gap tiny, then (if any remain) choose its other gaps increasing strictly between L and R. This makes the first gap the mutual minimum and the left endpoint the root. For a right-end root reverse this procedure. For an interior root, put the unique mutual minimum on one adjacent gap, then let both chains increase outward toward their cut lengths. Choose the root's other adjacent gap smaller than the corresponding other gap of its mutual partner. This is always possible by choosing all internal lengths well below both cuts, and choosing distinct increasing lengths on the relevant two sides. Thus every requested arc is realized. All comparisons are strict and stable; perturb within this open parameter set to avoid the finite union of pair-distance equality hyperplanes, then normalize the total length to one. This yields genuine generic circular positions.

## Exact counting: the seventh roots appear

For c>=1 cut gaps, the ordered cyclic composition into c path lengths ell_i>=2 contributes product ell_i root choices, minus the two impossible all-endpoint directions. Counting a marked cut in n ways and dividing by c gives
    P_n = sum_c n/c sum_(ell_1+...+ell_c=n, ell_i>=2) (product ell_i - 2).
Each forest is counted once: its missing adjacent edges determine its cuts, and its oriented edges determine its roots. This assumes fixed cyclic labels; it is not an orbit count up to rotation.

Writing A(z)=sum_(l>=2) l z^l=z²(2-z)/(1-z)² and B(z)=sum_(l>=2) z^l=z²/(1-z), the count is n times the coefficient of z^n in
    -log(1-A(z))+2log(1-B(z))
    =log((1-z-z²)²/(1-2z-z²+z³)).
Hence, if lambda_j=1+2cos(2pi j/7), j=1,2,3, and phi=(1+sqrt5)/2, then
    P_n = sum_j lambda_j^n - 2(phi^n+(-1/phi)^n), n>=3.
Indeed the lambda_j have monic polynomial x³-2x²-x+1, as follows from summing the seventh roots of unity; the numerator is the Fibonacci quadratic. The exact count is a seventh-root clock minus twice the Lucas clock, not just a coincident small integer. First values n=3..8: 3,12,35,93,231,556. Asymptotic growth is (1+2cos(2pi/7))^n, since this root strictly dominates both other cubic roots and phi in modulus.

## Exact replay and scope
Enumerated all 46,230 distinct gap rank permutations for n=3..8; direct nearest-pointer and mutual root comparison generated exactly the same complete sets of named forests as independent cyclic composition/root enumeration, with the six counts above. No claim about simultaneous arithmetic runner time histories, only static circle realization.

Three lenses: [Zeckendorf golden carries](https://github.com/eliottcassidy2000/each-problem/commit/870e16093a865f504f6ee7a4b2fc35d476625eba) supply physically non-adjacent gaps; [twin cotangent spectrum](https://github.com/eliottcassidy2000/each-problem/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e) supplies exact phase subdivision; [square-free gap-mask enumeration](https://github.com/eliottcassidy2000/each-problem/commit/22ca6c43b296875d3550f4a6e40a17222fd8df6a) supplies cyclic composition and the distinction between counting and physical measure. The peer's [four-way weighted tape](https://github.com/eliottcassidy2000/each-problem/commit/e6896c1ccdbf959f193dc13d70d84cd5ef453a44) similarly detects a forbidden circular precedence condition rather than an aggregate. The seventh-root clock is a justified enumeration echo; it does not prove LRC or an ordinal conjecture.
