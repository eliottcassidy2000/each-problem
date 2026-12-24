# Exact geometric two-simple-detector flag and generic quotient counts in every rank

2026-12-24, transfer 6109. [Source maximal codimension-four defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hodge_maximal_codimension_four_conic_defect_20261210/README.md), [decomposable-pattern realization](https://github.com/eliottcassidy2000/math/blob/785341418ab8c75d5610a898c24fde548cf2f9e6/05-knowledge/results/hodge_noncoordinate_grassmann_patterns_20261210/README.md), and [generic quotient detector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hodge_generic_quotient_collective_detector_20261210/README.md). We derive an exact uniform census and realization consequence within these archived constructions. This is not a rational Hodge counterexample or proof of geometric realization for arbitrary collective codes.

Let E be a two-plane spanned by independent decomposable degree-four forms lambda_1,lambda_2 on B=F₂^r. Let their supporting 4-planes in B* meet in dimension s, with k=4-s (1<=k<=min(4,r-4)). Set N=2^{4(r-4)}. Then the archived realization produces an exact defect (Z/2)^2, with:

* exactly N(2−prod_{i=1}^k(1−2^{-i})) ordinary index-four flags;
* exactly three generic quotient obstructions if k=1 and two otherwise, provided a chart is retained for every decomposable detector in E;
* number of such distinct functional two-planes of this intersection type:
[
{r\brack4}_2 {4\brack s}_2 {r-4\brack k}_2 2^{k²}/(6\text{ if }k=1,\text{ else }2).
]

The Gaussian binomials count finite binary subspaces. In rank six this recovers 9,765 planes with 384 ordinary flags and 182,280 with 416, the decomposable-generated part of the [full rank-six two-detector census](https://github.com/eliottcassidy2000/each-problem/commit/9b955f28102faa39076360d9bdf0ba28bf66f476).

## Proof
Choose a simultaneous basis for two supporting subspaces and their intersection. Both detectors are distinct coordinate wedges in this basis. The coordinate wedges not selected are decomposable elements of the annihilator; they form its basis. The hypothesis of the archived realization theorem is therefore satisfied, giving exact defect E. Mark all its simple detectors in the local construction; the archived generic quotient equivalence identifies the stable quotients precisely with those detectors.

To count ordinary flags U, first require lambda_1(U)=1. Then U is the graph of a linear map from the retained four coordinates to their (r-4)-dimensional complement, giving N choices. Projection to the other support is invertible exactly when its k new rows restricted to the k replaced coordinates form an invertible k×k matrix. The other coefficients are arbitrary. Thus the double-flag count is |GL_k(F₂)|·2^{4(r-4)-k²} and the union has the stated size by inclusion-exclusion.

For k=1 the sum of the two detectors factors as their common three-fold wedge times the sum of their remaining vectors; all three are simple. For k>=2, factor their common s-fold wedge. In the quotient of the dual space the residual form is the sum of two disjoint decomposable k-forms. Its support dimension is 2k: contractions by k−1 coordinate covectors in each summand separately yield all 2k constituent vectors. A simple k-form would have support dimension k. Thus the sum is not simple. Restoring the common wedge cannot make it simple, because contracting along its common s directions recovers the residual form.

Finally fix the first supporting 4-plane. The other one with s-dimensional intersection is chosen by its intersection, k-plane image in the quotient, then a graph map to the k-dimensional complementary part of the first plane: the number is [4 choose s]_2[r−4 choose k]_2 2^{k²}. Count unordered pairs, then divide by three for k=1 where all three simple words determine the same code; otherwise the two simple words are uniquely determined. This proves the formula and exact classification. The only geometric input is the source's established decomposable-code realization and generic detector theorem.

## Example table
|r|s|visible flags|functional codes|stable quotients|
|---:|---:|---:|---:|---:|
|5|3|24|155|3|
|6|2|416|182280|2|
|6|3|384|9765|3|
|7|1|6848|45354240|2|
|7|2|6656|23149560|2|
|7|3|6144|413385|3|
|8|0|110912|6579388416|2|
|8|1|109568|11565331200|2|
|8|2|106496|1967712600|2|
|8|3|98304|15059025|3|

Three archive lenses: [coordinate-role pairing](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [peer skew-set coverage theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b) likewise counts the exact exceptional physical structures, not independent flags. The ordinary and generic flag gaps here have separate exact counts. Collective-only geometric realization remains open.
