# The tribonacci fractional-depth residual has no full-shell limit law

Answer to the residual-distribution question after the [true radix length theorem](https://github.com/eliottcassidy2000/each-problem/commit/ff0e8149edf9d7d661a243cebd5e7c08421fe572). Let τ be the real root of X³−X²−X−1, α its upper-half-plane conjugate, θ=arg α, and L(N) the greedy fractional depth. For integer N sampled uniformly in [τ^k,τ^(k+1)) the bounded integer residual L(N)−2k has **no** limiting distribution as k runs over all integers. More generally the pair consisting of L(N)−2log_τ N and its mantissa N/τ^k has no joint limit there. On any shorter proportional shell [τ^k,τ^(k+ε)] with fixed 0<ε<1/2, even the scalar L(N)−2log_τ N has no limiting law. This does not classify subsequential limits or an average over k.

## A uniform half-plane certificate

A terminal nonzero digit gives an internal conjugate expansion
```
N α^L = Σ_(j≥0) d_j α^j,   d_0=1.
```
It is finite and has no 111, as in the greedy digit theorem. Thus at least one of d_1 and d_2 is zero. Both Re α and Re α² are negative and below −0.19. A rigorous lower bound for the real part of the expansion, valid even if all other negatively projected digits are kept, is
```
1+0.19+Σ_(j=1)^18 min(0,Re α^j) − 4(3/4)^19 > 1/8.
```
Certificate: take scale D=10^9, isolate τ between 1839286755/D and 1839286756/D by its cubic. Then integer lower/upper interval endpoints for D·Re α^j, j=0,1,2, are (D,D), (−419643378,−419643377), (−191487885,−191487882), from Re α=(1−τ)/2 and Re α²=2(Re α)^2−1/τ (both bounding terms monotone in τ here). Propagate the three-term tribonacci sum for both endpoints to j=18. The lower-endpoint sum with 1+0.19 is exactly 153615295/D. The remaining tail uses |α|<3/4. Thus no actual terminal expansion with L>0 can have cos(Lθ)≤0. This is a strict half-plane obstruction, not merely a radius upper bound.

## Every bounded residual is absent along infinitely many whole shells

The angle θ/π is irrational. Otherwise α/alphabar is a root of unity. The cubic is irreducible with nonsquare discriminant −44, so its splitting field has Galois group S_3 (complex conjugation gives the transposition). Some automorphism maps the ordered conjugate pair to (τ,α); the image of their ratio then has modulus τ/|α|>1, impossible for a root of unity.

The proved length bounds place J=L(N)−2k in a finite set of integers uniformly on [τ^k,τ^(k+1)). Fix any j in that finite set. The phases (2k+j)θ are dense on the circle, so infinitely many k have cos((2k+j)θ)<0. At each such k **every** integer in the shell fails J=j, regardless of its exact magnitude. If the residual distributions converged, the mass of j would therefore tend to zero. This holds for every j, contradicting total mass one on a fixed finite set. The joint mantissa statement follows because J is the continuous combination ((L(N)−2\log_τN)+2\log_τ(N/τ^k)) on these compact coordinates. On a short shell the possible real residual intervals [j−2ε,j] are disjoint compact sets. Continuous tests separating each interval recover its J-mass, so a scalar limit is impossible there too.

Three archive lenses: [mixed exit fibre versus a refined mark](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72033-L72044) suggests isolating the angular label before averaging; [seam-boundary filtration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37608-L37624) separates a stable tape from what its boundary lift sees; [grid aliasing versus universal control](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19513-L19522) distinguishes agreement of some projected counts from a genuine all-shell sampling limit. The [same-address atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md) makes the same general distinction. No statement about the integer tribonacci ribbon tape or unrestricted Hamilton counts follows.
