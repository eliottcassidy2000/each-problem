# Paley type is not a concrete Paley tournament: orbit divisibility and a voltage ledger

Source: [oracle S14](https://github.com/eliottcassidy2000/math/commit/b5a0e67eb42bed2843d516511c7938a6bd97c7cd), actual Paley3.lean and PaleyAxiomatic.lean at that commit. The source theorem assumes the isomorphism; its axiom audit does not construct the instance. Every regular three-vertex tournament is a directed triangle, so the isomorphism follows from regularity alone. At seven vertices the abstract PaleyType fields (odd order, regularity, base path, self-converse) do not determine the concrete Paley board: the interval circulant is also regular, self-converse by negation, and admits a descending-path relabeling via its unit-step path.

## Concrete invariants
For the square-difference tournament on F_q, q=p^e≡3 mod4, affine square multipliers and translations act freely on ordered Hamilton paths (an element fixing an ordered list fixes every vertex). Frobenius adds e distinct automorphisms modulo the affine group. Thus q(q−1)e/2 divides H. This proof needs the actual field action, not merely PaleyType.

For directed Hamilton cycles C counted modulo cyclic rotation, translations in the additive elementary abelian group act. The stabilizer embeds in the cyclic rotation group of the cycle, since a directed Hamilton cycle is a cyclically ordered list and the action is faithful. Hence the stabilizer is either trivial or a line L of order p. In particular p^(e−1)|C. For each line L, put N_L=#cycles invariant under L. Distinct line banks are disjoint; all cycles outside their union lie in orbits of size q. Therefore
C ≡ Σ_L N_L (mod q).
All N_L agree, since the nonzero square multipliers act transitively on F_p-lines: e odd, p≡3 mod4, and every line has a square representative. Hence C≡((q−1)/(p−1))N_L mod q.

For e=1, the invariant cycles are precisely constant nonzero square-step lists, so C≡(p−1)/2 mod p. For e>1 there is a literal quotient-voltage computation. Choose representatives of F_q/L and identify L with F_p. For each oriented cyclic list of the q/p quotient vertices, rooted at the zero coset, an L-equivariant successor map is uniquely determined by a choice of lift increment r for every quotient arc i→j with representative difference +r a nonzero square. The map lifts to one Hamilton cycle iff the sum of increments in L is nonzero, since after one quotient circuit the internal translation is that sum and any nonzero element generates L. Multiply the edge polynomials Σ_allowed r z^r in Z[z]/(z^p−1) and sum the nonconstant coefficients over all quotient cyclic lists. This gives N_L without enumerating full-order Hamilton cycles.

## Exact replays
Subset path DP D[S,j]=Σ_(i∈S−j with i→j)D[S−j,i], singleton initial 1, gives (H, C):
- p=3 concrete (3,1), interval (3,1);
- p=7 concrete (189,24), interval (175,17);
- p=11 concrete (95095,5505), interval (93027,5109).
For C restrict the start to zero and sum terminal states with an arc back to zero. Relabel the interval to descending orientation along its unit-step path. Thus the abstract interface is insufficient already at 7; this does not contradict the conditional S14 audit.

For F27=F3[X]/(X³−X−1), the polynomial has no root in F3 and is irreducible. Encode a+bX+cX² by a+3b+9c. Squares are {1,3,4,5,9,11,12,13,15,16,20,22,25}. Take L=F3 and representatives 3i for i=0..8. Enumerate the 8! orders of the other quotient sites. Start weights (1,0,0), for each adjacent pair i,j including the closing arc convolve cyclically mod3 by the allowed set {r: 3j−3i+r, interpreted in the field, is a square}. Accumulated voltage counts (785133,784557,785709). Hence N_L=1570266, divisible by 27, and C(Paley(27))≡0 mod27. This is a congruence, not its exact Hamilton-cycle count or a Hamilton-path maximization claim.

Archive lenses: [signed root transport](https://github.com/eliottcassidy2000/each-problem/commit/4fa5b7828ca9e75215b15fe3afcf291660c5a1a9), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). These concern the exact action register, not a replacement for the concrete Paley construction.
