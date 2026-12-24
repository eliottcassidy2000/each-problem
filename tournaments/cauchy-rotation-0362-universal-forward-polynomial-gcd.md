# Rotation 362 — common forward-polynomial divisor in every characteristic

Source: [Opus S46](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae). Its question about the gcd of F(T,x) across all n-tournaments has a closed answer, including the modular situation invisible over Q. Its purported universal real parts of A eigenvalues only apply to regular tournaments; a transitive tournament is strictly triangular and all eigenvalues are 0.

Let E_m(x) denote the descent Eulerian polynomial. By the exact [congruence ideal](https://github.com/eliottcassidy2000/each-problem/commit/52ba0ab7f230f23b3237277ef44cebc11fa4b21e), for any field K the monic common gcd is the gcd of E_n(x) and the polynomials 2(x−1)^(2j)E_(n−2j)(x), 1≤j≤floor((n−1)/2).

**Characteristic zero:** gcd=1 at odd n and x+1 at even n. The last generator is a power of x−1 times either E_1=1 or E_2=1+x. E_n(1)=n! excludes x−1. At even n palindrome symmetry gives x+1; the last generator has multiplicity exactly one. n=1,2 follow directly.

**Characteristic 2:** every F_T is exactly (x+1)^(n−1) mod2. OCF correction terms vanish, and E_n mod2 has this formula by the Eulerian generating series (or Eulerian recurrence).

**Odd prime characteristic p:** Write r_* for the largest integer ≤min(n,p−1) of the same parity as n. The monic common gcd is

    (x−1)^(n−r_*) (x+1)^[n even].

In particular at odd n the x−1 exponent is max(0,n−p+2); at even n it is max(0,n−p+1). No other common factor, and for even n the x+1 factor remains simple in every odd characteristic.

Proof of the exact Eulerian order: E_m(x)=(1−x)^(m+1) Σ_(a≥1) a^m x^(a−1). Over F_p the sequence is periodic with period p. Write r in {1,…,p−1} congruent m mod(p−1). Then E_m(x)=(1−x)^(m+1−p) Σ_(a=1)^(p−1) a^r x^(a−1) in the rational function field. The coefficient of (x−1)^h in the finite sum is Σ a^r binom(a−1,h). For 0≤h<p−1−r it vanishes by finite-field power sum orthogonality. At h=p−1−r it equals −1/h!, because the leading monomial has degree p−1, and every lower positive power sums to zero. Thus ord_(x−1) E_m=m−r exactly, also for m<p−1 where the negative prefactor exponent cancels. For a singleton generator indexed by m=n−2j, the order is n−r. Include E_n (j=0). Since p−1 is even and m decreases by two, the maximal residue r is exactly r_*; taking minimum of all orders proves the formula. The last singleton excludes any factor other than x±1. The characteristic-two argument follows from the same calculation with r=1 and no nonempty OCF term surviving.

This recovers the archival (1+x) factor question and upgrades it to a full common divisor law, uniform in n and all fields. The proof says nothing about the maximum multiplicity at a particular tournament, or log-concavity. Roots: S46 factorization, S44 exact root phase, S35c10 named Stirling partitions. The peer's [literal prime-power group-ring seam](https://github.com/eliottcassidy2000/each-problem/commit/6a9299b5f9abc649dd2ea88acbd2403b711243d5) is a parallel warning: degeneration mod p creates genuine extra common roots, which are absent in characteristic zero. This is a universal polynomial constraint, not full Chan–Pak realization.
