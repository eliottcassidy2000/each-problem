# Tournament spectrum has no cubic wall

Source [S94](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9) suggested algebraic degrees <=3 might be intrinsic. The cyclic interval tournament furnishes an exact all-order counterexample, including composite orders.

Let n=2m+1>=3, arcs i→i+j for 1<=j<=m modulo n, and let ζ be a primitive nth root. For the Fourier mode ζ^i, the skew-adjacency eigenvalue is

s=Σ_(j=1)^m(ζ^j−ζ^(−j))=(1+ζ−2ζ^(m+1))/(1−ζ).

Put w=ζ^(m+1), so w²=ζ and w is primitive (gcd(m+1,n)=1). The numerator is (1−w)² and denominator 1−w². Hence s=(1−w)/(1+w), with inverse w=(1−s)/(1+s). The primitive-mode adjacency eigenvalue is (s−1)/2, because the all-ones matrix vanishes on this nontrivial mode. Consequently both eigenvalues generate exactly Q(ζ_n), of degree φ(n). There are unbounded degrees already at primes, and every odd-conductor cyclotomic field is realized by a literal tournament skew eigenvalue. A mode of conductor d|n similarly generates Q(ζ_d), by the same formula applied to ζ of order d; w remains primitive of order d. No generic Galois argument about arbitrary tournaments is needed.

Since complex conjugation negates s, and every Galois conjugate is determined by w, the stabilizer of s² is precisely {1,−1} in the cyclotomic Galois group. Thus the squared eigenvalue generates the real cyclotomic subfield of degree φ(d)/2. Even an unsigned squared spectral read therefore has unbounded algebraic degree.

At odd conductor d>1 the algebraic norm of s is Φ_d(1)/Φ_d(−1) = Φ_d(1). The denominator is a unit because Φ_d(−1)=1 for odd d>1. The latter standard identity follows from Φ_(2d)(x)=Φ_d(−x) and the values Φ_N(1)=p if N is a prime power, 1 otherwise (obtained by evaluating (x^N−1)/(x−1)=prod_(D|N,D>1)Φ_D(x) at 1 and induction). Thus N(s) is p at d=p^a and 1 otherwise. This separates algebraic degree from a small norm; relative to [Gauss's physical Smith norm ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/4b849354deb563555a20f259c6322bedfc5bf571), the full eigenvalue and its scalar norm must not be conflated.

Examples: n=7 has primitive adjacency degree6 and squared skew degree3; n=9 has degrees6 and3 but prime-power norm3; n=15 has degrees8 and4 and norm1; n=25 has degrees20 and10 and norm5. The Möbius inverse proves exact field generation, not just an upper bound on the degrees. The archive's finite numeric atlas and Paley-specific quadratic eigenvalues are useful special cases, not a structural wall.
