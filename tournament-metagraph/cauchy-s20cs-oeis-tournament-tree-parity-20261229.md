# The two principal-path sequence identifications have different meanings

Transfer 1186. [S20cs](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) associates the odd rail with [OEIS A113077](https://oeis.org/A113077) and the even rail with [OEIS A368322](https://oeis.org/A368322). The primary sequence entries confirm the numeric matches, not the graph identifications. A113077 counts successive descendants in a label-growing tree (label t gives children t+1 through 2t); it has the even entry 1656 at depth four. By Rédei's oddness theorem no tournament has 1656 directed Hamilton paths. Thus the proposed odd rail equality cannot be literal for all n. It is not merely an unverified extrapolation.

## The exact parity compiler for the tournament-sequence tree

Define F_0(t)=1, F_(r+1)(t)=Σ_(j=t+1)^(2t) F_r(j), for t≥0. A113077 is F_r(3). Work mod 2 in the binomial-function basis E_k(t)=binom(t,k). Summing the binomial coefficients and applying Lucas to 2t+1 gives

L E_k = E_(floor((k+1)/2)) + E_k + E_(k+1)  (mod 2).

Thus starting from coefficient bit 0, advance every active bit k by XOR-toggling those three locations. This is an exact triangular additive automaton with a fold, rather than just Rule 90. The top coefficient at level r is always E_r with coefficient 1 (the other two positions are ≤k). Consequently the exact least positive period of F_r(t) mod 2 in the starting label t is

**2^ceil(log2(r+1)).**

Proof: Lucas implies every E_k, k<2^h, is periodic with period 2^h. These E_k form a basis of all binary functions on residues mod 2^h by their triangular evaluation matrix on t=0..2^h−1. Functions invariant under a shift by 2^(h−1) are precisely the span of the first 2^(h−1) basis vectors. For 2^(h−1)≤r<2^h the nonzero top coefficient excludes that span, and a least period dividing 2^h must therefore be the whole 2^h. At r=0 the constant period is 1. For t=3 only coefficients k=0,1,2,3 are read, by Lucas. All-depth XOR recursion is exact; at depth four active positions are {1,2,4}, whose value at 3 is zero.

First levels r, active coefficient positions, parity F_r(3):
0: {0} → 1
1: {1} → 1
2: {2} → 1
3: {1,2,3} → 1
4: {1,2,4} → 0
5: {1,2,3,4,5} → 1
6: {1,3,6} → 0
7: {4,6,7} → 0
8: {2,3,5,6,8} → 0
9: {1,5,7,8,9} → 1
10: {2,3,6,7,10} → 0
11: {1,3,5,6,8,10,11} → 0

Cross-checked the compiler against direct periodic state updates through 49 levels. No claim that the parity stream solves a Wolfram prize or Gilbreath conjecture.

## The even rail: a different exact combinatorial object

A368322 has e.g.f. exp(2x)/(4−3exp x). It therefore counts labeled structures consisting of a two-colored set of distinguished leftover sites and an ordered partition of remaining sites into nonempty blocks, each with three possible colors. It is also the raw moment E[(2+G)^r] for the geometric variable P(G=j)=(1/4)(3/4)^j. Expanding the e.g.f. gives the archive's initial values; modulo 2 the recurrence a_r=2^r+3Σ_(k=1)^r binom(r,k)a_(r−k) shows every a_r odd by induction. Modulo 3 a_r≡2^r. Neither congruence implies graph realization. Independent marked-eight census: among all 176 SC tournaments exactly one has H=389 (mask 86118992); SC maximum 661. This is a real hit, not proof for arbitrary r.

## Three archive lenses
- [Even/odd cumulant duality](https://github.com/eliottcassidy2000/math/commit/99fc1155de7bbba117952c198eabd4353fe20847): the binary tree mode and literal H parity must be kept as different registers.
- [Square/hexagon coherence insufficiency](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c): identical small initial numbers do not resolve the first obstruction, just as 7 and 21 need more than tile symmetry.
- [Radius-one band overconstraint](https://github.com/eliottcassidy2000/math/commit/05ee40b924659b9d5a83e89ff7c08c28a4ef04d2): exact power-of-two period cutoffs follow from the top active coefficient, not sampled repetitions.
- Shannon's earlier work on literal binary Walsh registers motivates retaining the whole coefficient tape rather than reading only F_r(3). The folded operator is not a pure two-neighbor Rule 90 update.
