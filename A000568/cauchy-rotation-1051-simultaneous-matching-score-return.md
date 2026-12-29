# Simultaneous matching flips: factorial score-return multiplicity

Chronological transfer 1051, [S20az-final binary symmetry universalization](https://github.com/eliottcassidy2000/math/commit/4771aa3b3e226bd1428ed129e8570d6c44db4bc2). Its universal Z/2 return law is false: the global complement involution on a binary cube of dimension >=3 has no single-bit flip staying in an orbit. A quotient which forgets a fixed bit instead admits that flip with certainty. Binary symmetry alone does not specify a distribution. The binary symmetric channel capacity also vanishes quadratically, not with a square root: 1-H_2(1/2-δ)=2δ²/log 2+O(δ⁴).

Here is a physical extra law on the tournament score-multiset quotient. It differs from the individually-neutral matching in [transfer 1049](https://github.com/eliottcassidy2000/each-problem/commit/d1ce4e2bbd63747067a8f39b0f304c986d44629b).

Choose r disjoint marked arcs in a uniform tournament, condition on their directions a_i→b_i, and flip all r at once. Let U_i be the original outdegree of a_i minus one, V_i the original outdegree of b_i. Then the sorted score multiset returns if and only if the multiset of U_i equals the multiset of V_i. Indeed, in cumulative score coordinates the changes are exactly sum_i(e_{U_i}-e_{V_i}); vertex disjointness means none of the endpoints has a second change.

**Theorem.** Uniformly for r=o(n^(1/4)), the probability of simultaneous score-multiset return is
(1+o(1)) r! f(n)^r,
where f(n)=binom(2n-4,n-2)/4^(n-2). In this same regime the probability of all marked arcs individually neutral is (1+o(1)) f(n)^r. The factorial is a matching multiplicity, not an additional scalar Wallis factor.

Proof. Condition on all arcs between the 2r marked vertices. The remaining neighborhood wins at each endpoint are mutually independent Bin(m,1/2), m=n-2r. For a prescribed permutation σ of r sites, event E_σ={U_i=V_{σ(i)} for each i} now involves r independent pairs of independent binomial variables with additive shifts at most 2r. Its conditional probability is a product of r factors B_m(k)=4^(-m)binom(2m,m+k), |k|<=2r. Each B_m(k)/B_m(0)=1+O(r²/m) uniformly from the consecutive coefficient product (for r=o(n^(1/4))). Consequently P(E_σ | marked interior)=(1+O(r³/n))B_m(0)^r=(1+O(r³/n+r²/n))f(n)^r uniformly in σ and in the marked interior. This includes σ=id, the individual-neutral event.

On E_σ and conditional on the marked interior, the r matched scores V_j remain mutually independent. Each conditional point mass is a product of two binomial masses divided by B_m(k), hence is O(m^-1/2), uniformly in the shifts. The probability of a collision between any two V_j is therefore O(r²/√m)=o(1) uniformly under every E_σ. On the no-collision event, the σ satisfying the multiset match is unique. Summing P(E_σ) supplies the upper bound for the union; summing the disjoint no-collision E_σ supplies a lower bound of 1-O(r²/√m) times that sum. Averaging over marked interior proves the formula with an explicit relative bound O(r³/n+r²/√n) in this regime.

This also identifies the first potential birthday obstruction to the factorial approximation at r≈n^(1/4). No claim is made that this threshold is sharp or that the same approximation holds for proportional banks: the individual-neutral proportional-bank theorem retains one specific matching, whereas the simultaneous event takes their union.

## Finite checks for two marked arcs

Exhaust all orientations with both marked arcs fixed forward. Compare sorted scores before and after physically flipping both; test equality of the two multisets independently and count the identity and transposition assignments.

|n|boards|identity|transposition|both assignments|simultaneous return|
|--:|--:|--:|--:|--:|--:|
|4|16|4|2|2|4|
|5|256|24|16|4|36|
|6|8192|592|452|172|872|

No disagreement. The simultaneous return can occur without either arc being individually neutral.

## Crosswalk

- [Peer's two-saddle marked Wallis parity law](https://github.com/eliottcassidy2000/each-problem/commit/cdaca702a463884ee5825820c7974a45b7015d76): exact physical parity sheet on a perfect matching is a different observation from the score permutation multiplicity.
- [Two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8): quotient characters and marked lines must not be collapsed into a scalar count.
- [Cauchy cyclic projection norm-defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): aggregation of a group orbit has an integral multiplicity, or an index, beyond the unmarked quantity.
- [Archive named two-endpoint pack bank](https://github.com/eliottcassidy2000/math/commit/a7b2be4385fc32a3f074964b0d2498ae9bf1c2dd): keep the actual endpoint assignment before factoring.
- [Archive perfect traces and dualizing generators](https://github.com/eliottcassidy2000/math/commit/74d9e040db0f924e11b0f10227ded988e16ab4b8): a marked return can carry information dropped by a quotient.
- [Archive dyadic sheet Smith factors](https://github.com/eliottcassidy2000/math/commit/61b28c8a14b295f0df944c9e48ec388e5299b069): the group action has literal algebraic content; there is no universal square-root rate.

Next: characterize the simultaneous return through the birthday collision threshold using conditional occupancies. This is a physical probability theorem, not an unrestricted conjecture proof.
