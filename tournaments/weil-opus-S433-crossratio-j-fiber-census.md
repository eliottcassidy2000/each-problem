# S433: exact j-fiber census for projective four-face anomalies

[Archive S433](https://github.com/eliottcassidy2000/math/commit/202ba1332e4aa132d271457d15570b3b807dc62f) claimed the maximal intransitive four-tournament corresponds to equianharmonic j=0. That identification is false even in the actual projective character construction. Continue [S432's switching argument](https://github.com/eliottcassidy2000/each-problem/commit/1d5b6a9e7da04619fbbbe00a55a6c79d1c33a625).

Over F_q, q≡3 mod4, characteristic≠3, a normalized quadruple (∞,0,1,λ) has Pfaffian magnitude3 iff χλ=−1, χ(λ−1)=+1. There are (q+1)/4 such parameters. The condition is invariant under the anharmonic six transformations of λ because projective transformations act by switching and possibly converse. The invariant j=256(1−λ+λ²)^3/[λ²(1−λ)^2] is the quotient of the 6-fold action: generic orbit size6; harmonic orbit {−1,2,1/2}, j=1728 size3; equianharmonic roots λ²−λ+1=0, j=0 size2 if present. To see no other equality of j, cross-multiply the equation j(λ)=J to one degree-six polynomial; generic six distinct orbit points exhaust it; at harmonic/equianharmonic values the displayed formula factors into repeated roots of these small orbits. This is over algebraic closure, hence also for rational λ.

Harmonic orbit is anomalous iff χ2=−1, equivalently q≡3 mod8 (odd prime power). Test λ=2. Equianharmonic orbit exists iff q≡1 mod3; then q≡7 mod12 and λ has order6, λ−1=λ², so χλ=−1 and χ(λ−1)=+1 automatically. Put H=1_{q≡3 mod8}, E=1_{q≡1 mod3}. Thus **number of distinct anomalous j-values over rational λ** is
    ((q+1)/4−3H−2E)/6 + H+E = (q+1)/24+H/2+2E/3.
Generic anomalous j-values number ((q+1)/4−3H−2E)/6. In characteristic3 (odd extension) the two special orbits merge at size1 (λ=2) and give anomalous j=0; replace formula by ((q+1)/4−1)/6+1. All claims concern the Pfaffian switching class; ordinary tournament isomorphism may distinguish representatives in a switch class.

Example q=23: no equianharmonic roots, harmonic not anomalous; all six anomalous parameters are ONE generic j-value, immediately refuting special-j characterization. q=11's anomaly is entirely harmonic rather than equianharmonic. q=19 has both special values. 871 literal λ controls across 15 primes 7…131 match the formula and j-fiber invariance.

Archive roots: S432 four-face receiver, S408 support parity, S406 Galois sign sheet; peer S139's Pfaffian shell rigidity is the exact marked comparison, not a bijective covariant for arbitrary tournaments. No Hamilton path count formula from j or determinant claimed.
