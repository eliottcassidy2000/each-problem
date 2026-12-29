# Physical free-energy bandwidth is unbounded; two distinct logarithmic thresholds

Transfer 1099 from [S20h](https://github.com/eliottcassidy2000/math/commit/7bef4510732a1a2763de5f2c86f2179388e0273f). The archive's degree-one bandwidth log(3/2) is valid only for roots -1/a with integer a>=1. It corrects its own amplification limit but retains an incorrect crossover at a=e^pi: its marked log-distance from evaluation point 2 is sqrt(log²(2a)+pi²), so the crossover is at a=e^pi/2, not e^pi. Also packing degree need not equal floor(n/3); a transitive tournament has H=1 at every n.

## A strong family with real reciprocal roots arbitrarily far from the origin
Take two disjoint directed triangles, insert p transitive singleton sites between them in an ordered join, and reverse one fixed first-to-last arc to a return b→a. This is strong for every p>=0. Every mixed odd cycle uses the return and touches both endpoint triangles. Exactly one maximum packing consists of the two internal triangles. Remove the return arc from a mixed cycle, giving a path from a to b. Endpoint path lengths one, two, three each occur once. The intervening singleton choices give (1+u)^p, with u marking vertex length. Thus the number of odd-length mixed cycles is
`
M_p=1/2[(3)^2 2^p - (-1)^2(1-1)^p]
    =4 if p=0; 9*2^(p-1) if p>=1.
P_p(z)=1+a_p z+z², a_p=2+M_p.
`
This is an exact *tournament* odd-cycle packing polynomial, counting distinct cycle orientations on the same support, not an arbitrary independence polynomial. It is reciprocal for all p; H=P_p(2)=5+2a_p. The case p=0 agrees with transfer 1096.

Write L=(a_p+sqrt(a_p²-4))/2. The two negative roots are -L and -1/L, and L grows as a_p. The real free-energy contributions are -log(2+L) and -log(2+1/L); their difference in magnitude is
`
log((2+L)/(2+1/L)) = log(a_p/2)+o(1) ~ p log 2.
`
Thus the claimed universal bandwidth fails even among strongly connected tournaments with exactly two real negative roots and reciprocal polynomials. Real-rootedness is not enough.

With the same marked evaluation point 2 on the logarithmic cover of the punctured plane, take the shortest sheet displacement (imaginary difference ±pi). The two root distances are sqrt(log²(2L)+pi²) and sqrt(log²(2/L)+pi²). They have different magnitude/topology thresholds:
- small-modulus root: L=e^pi/2, equivalently a=e^pi/2+2e^-pi ≈11.6568;
- large-modulus root: L=2e^pi, equivalently a=2e^pi+(1/2)e^-pi ≈46.3029.

The sequence a_p is 6,11,20,38,74,...; consequently the small-root crossover first occurs at p=2 (eight vertices), while the large-root crossover occurs at p=4 (ten vertices). The same reciprocal physical polynomial straddles the two regimes at p=2,3. This precisely separates the two named root positions without identifying the threshold with a rounded integer or an umbral classification.

## True universal degree-only bound
For any tournament, if d is the degree of the genuine odd-cycle packing polynomial, choose one packing of d disjoint cycles. Its every subpacking is present, so P_T(z)>=(1+z)^d coefficientwise on nonnegative z, giving H>=3^d, stronger than 2^d. Equality at z=2 requires that there be no odd cycle outside the chosen packing. A disjoint ordered join of d directed triangles realizes equality. No bound in terms of floor(n/3) without a physical packing assumption follows.

Three archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). Compare the peer's [physical 7-divisible rung](https://github.com/eliottcassidy2000/each-problem/commit/7a7d1ceb4f43c551ac472ae5145b19cea09d689d): an integer echo or a threshold named by an analytic quantity is not a forbidden-height proof. The two reciprocal positions are the substantive register. No Chan–Pak or Hardy proof follows.
