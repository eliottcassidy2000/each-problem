# Fixed positive excess with bounded divisor count

Source: [Session 83 aliquot divisor grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/README.md). Extend its perfect-prefix identity to an effective complete finite-exception algorithm for each fixed divisor-count bound. We do not assert literature priority.

Write E(n)=σ(n)-2n and τ(n) for divisor count. Fix an integer e≥0 and D≥1. Consider E(n)=e, τ(n)≤D. All such n can be enumerated by a finite search, together with at most one infinite family: if e>0, M=e/2 is an integer perfect number and 2τ(M)≤D, then all Mq for primes q not dividing M belong. There are only finitely many remaining sources. For exact τ(n)=D replace the last condition by 2τ(M)=D.

Proof / effective algorithm: enumerate the finitely many exponent sequences (a_1,...,a_r) with a_j≥1 and product(a_j+1)≤D. Assign distinct prime factors in increasing order. At a partial prefix M with r' remaining prime factors, let n=Mm; gcd(M,m)=1. If no factors remain test E(M)=e. Otherwise branch by its excess.

1. E(M)>0: E(Mm)=E(M)m+σ(M)s(m)≥E(M)m, so m≤e/E(M). Thus all remaining primes and powers have a finite bound.
2. E(M)=0: E(Mm)=2M s(m). If e=0, only m=1; if 2M does not divide e, no solutions. Otherwise t=e/(2M)>0. For t=1, m is prime, giving the displayed infinite branch (subject to ordered-prime and exponent requirements). For t>1 every m is composite. Its smallest prime p≤sqrt(m) gives proper divisors 1 and m/p, so t≥1+sqrt(m), i.e. m≤(t-1)^2. All branches are finite.
3. E(M)<0: let d=2M-σ(M)>0, and P be the smallest unassigned prime of m. Since e≥0, σ(m)/m≥2M/σ(M)=1+d/σ(M). For each of r' distinct primes p≥P, σ(p^a)/p^a < p/(p-1) ≤ 1+1/(P-1). Consequently
log(2M/σ(M)) < r'/(P-1).
Since log(1+d/σ(M))≥d/(σ(M)+d)=d/(2M), necessarily P<1+2Mr'/d. Enumerating the next prime below this rational bound and assigning its specified exponent strictly reduces depth. The root M=1 is deficient. The entire finite search tree, except for explicit prime branches in case 2, terminates.

Conversely Mq has E=2M and τ=2τ(M) by coprimality. The increasing-order search discovers primes q greater than the largest prime factor of M; the finitely many smaller q can simply be tested or added, and the infinite family itself contains every coprime prime q. No need to assume the existence of odd perfect numbers: for any given e, M=e/2 is a single explicit number whose sigma is decidable. For e=12, M=6, the first infinite term-count layer is τ=8 (seven proper divisors), matching the archive. For e=56 it is M=28 and τ=12. In particular **fixed excess two has only finitely many sources at every bounded divisor count**, since M=1 is not perfect. This does not give a bound independent of divisor count, nor solve the unrestricted fixed-excess or odd-perfect problem.

For reproducibility implement recursive search using the exact integer strict bound d(P-1)<2Mr'; the other cases only need σ(M), τ(M), and integer trial division. This is an effective but potentially enormous enumeration, not an efficient algorithm in bit length.
