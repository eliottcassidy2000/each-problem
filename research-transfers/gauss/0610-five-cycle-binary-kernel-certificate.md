# Transfer 610 — binary kernel certificate for five-cycle parity and the alpha1=3 correction

Source [S72 checkpoint](https://github.com/eliottcassidy2000/math/commit/aa9a560240c40588eb689326baea12a522bc3368), with the actual [d5 parity output](https://github.com/eliottcassidy2000/math/blob/aa9a560240c40588eb689326baea12a522bc3368/05-knowledge/results/d5_parity_mod4.out) and [three-cycle construction](https://github.com/eliottcassidy2000/math/blob/aa9a560240c40588eb689326baea12a522bc3368/05-knowledge/results/alpha1_3_n9_disjoint.out). The latter confuses edges of the conflict graph with pairs of disjoint cycles; the former searches for a score/triangle parity rule that is not complete.

## Five-card criterion

Let A be the usual zero-diagonal tournament adjacency over F2. For any five-name card S, det A_S equals its directed Hamilton-cycle count modulo two: determinant expansion becomes permanent mod2, and the only possible permutation cycle structure covering all five vertices has one 5-cycle (no loops or 2-cycles; every directed cycle needs at least three vertices). Thus d5(T) mod2 is the coefficient of x^(n−5) in det(xI+A) over F2, exactly, for every n≥5. This computes the sum without enumerating every 5-card.

There is also a simple exact named kernel test on a five-card. For x in F2^5,
`x^T A x = C(wt(x),2) mod2,`
since A_ij+A_ji=1 on distinct indices. Thus any nonzero kernel vector has weight 1,4 or 5. These exhaust the possibilities at n=5. Consequently d5 is even on a five-card iff at least one of the following holds:
1. Some column of A is zero (a source vertex);
2. All outdegrees are even (A1=0);
3. The vector of outdegree parities equals an actual column of A (A(1+e_i)=0 for some i).
For odd d5 all three tests fail. This criterion explains why the scalar sorted score sequence is insufficient: test 3 retains the named contact column.

More generally ker A is totally isotropic for the tournament-independent quadratic form q(x)=C(wt(x),2) mod2. Its polar form is x^T(J+I)y. Indeed for two kernel vectors x,y both x^T A y and y^T A x are zero. This gives the same local quadratic restriction at all orders, though weights beyond five then require additional tests.

For seven names the coefficient of x^(n−7) no longer counts d7 alone: it is d7 plus the number of vertex-disjoint directed 3-cycle/4-cycle pairs, mod2 (the only other possible cycle cover of seven vertices is 3+4). Thus the first missing scalar register has a physical complementary-cycle meaning. The underlying polynomial identity is not a scalar parity rule for arbitrary odd lengths.

## Exact all-order alpha1=3 profile

The [complete small-stock strong-core closure](https://github.com/eliottcassidy2000/each-problem/commit/63a6cd6dbcb22918e952995ce733b637967c6c55) proves that no strong tournament has exactly three odd cycles. In any tournament with alpha1=3, SCC decomposition therefore has either one core of stock 2 and one of stock 1, or three cores of stock 1. The unique stock-2 strong class has four vertices; the unique stock-1 core is C3. Hence the first family starts at order 7 and has P=(1+2x)(1+x)=1+3x+2x², H=15. The second starts at order 9 and has P=(1+x)^3, alpha2=3 and H=27. Both permit arbitrary singleton padding. No alpha1=3 tournament has alpha2=0, at any order. The archive's statement alpha2=0 for the three disjoint triangles mistakenly counted conflict graph edges, whereas alpha2 is the number of its independent two-sets.

## Connections
* [Bisection and named far-element residual](https://github.com/eliottcassidy2000/math/commit/59e361ddc88ac62888af1ab440a4a1e3c3fbcd21) separates a scalar from its actual witness, as the parity-column test does.
* [Möbius-sinc gcd block localization](https://github.com/eliottcassidy2000/math/commit/4305f7f27c55b5ae10ee497cfe7f253e445ec77a) illustrates retaining the physical complementary indices rather than merging their mass.
* [Complex susceptibility rigidity](https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c) motivates keeping a full signed/binary representation before extracting a single bit.
The [nine-site Smith collision](https://github.com/eliottcassidy2000/each-problem/commit/4b849354deb563555a20f259c6322bedfc5bf571) similarly needs the integral observer rather than just its norm. None of these parity mechanisms proves all odd Hamilton counts realizable.