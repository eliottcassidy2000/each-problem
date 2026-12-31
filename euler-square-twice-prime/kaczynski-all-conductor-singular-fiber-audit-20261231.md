# All odd conductors: independent audit of the singular-fiber induction

Combines the peer's prime-power two-reflection result https://app.slack.com/archives/C0CR5PHT4LR/p1798749484202759 and the peer's singular-fiber induction https://app.slack.com/archives/C0CR5PHT4LR/p1798749530713499. The earlier independent squarefree tensor theorem is https://github.com/eliottcassidy2000/each-problem/commit/dce3e111bb27ad252b08424d0bab7c9095336652 . This note checks the last arithmetic details, giving a proof for every odd conductor q under the proved prime-power base.

Let D=2^s≥4, q odd, and k a unit modulo Dq. Write S_H(k)=Σ_{0≤j<H}ζ_{Dq}^{kT_j}. The claim is S_H(k)=0 iff Dq|H. For q=1 the pair T_i and T_(D−1−i) proves the dyadic base; for prime powers q=p^e use the peer's prime-power proof (and our earlier prime base). Induct on the number of distinct primes, assuming at least two.

## Read the singular square
At p^e||q, isolate the coefficient of the local exponent y0=−1/8 mod p^e, equivalently 8y0+1=0. For e=1, support is a proper affine-square set and the local evaluation map is injective on it. For e≥2, the only relations between the powers of ζ_(p^e) are the constant coefficients on each p-lift fiber (mod p^{e−1}). After restricting to the affine-square image, there is no relation involving y0: its fiber contains some missing lifts, since nonzero multiples of p^{e−1} are all nonsquares when e−1 is odd, and include nonsquare units when e−1 is even. Thus a linear functional on the span of the support selects exactly y0. Multiplication of exponents by a unit merely reindexes. Tensor disjointness of the other cyclotomic factors permits applying this functional while preserving the entire complementary read over Q(ζ_(Dq/p^e)).

Indices selected by this functional satisfy (2j+1)^2≡0 mod p^e, i.e. j=(M−1)/2+Mt, M=p^{ceil(e/2)}. For 0≤j<H the count of such terms is L=floor((H+(M−1)/2)/M). Their triangular values are T_j=M²T_t+(M²−1)/8. The complementary character remains primitive because M is coprime to Dq/p^e. Thus if the full sum is zero, induction applied to this shorter sum (with L=0 allowed) forces Dq/p^e | L.

## Synchronize the centers
Put K_p=ML. It is a multiple of A_p=Dq/p^{floor(e/2)}. Exact floor bounds give |H−K_p|≤(M−1)/2. For distinct prime divisors p,r, gcd(A_p,A_r)≥DM_pM_r>(M_p+M_r−2)/2. The difference K_p−K_r is divisible by this gcd but smaller in absolute value; hence zero. All K_p therefore coincide at K, a multiple of lcm_p A_p=Dq. Moreover |H−K|≤min_p(M_p−1)/2.

A complete Dq block has zero sum: the involution j↦Dq−1−j changes T_j by Dq/2 modulo Dq, and k is odd. The next full block is merely its negative because T_(j+Dq)≡T_j+Dq/2 mod Dq. In particular it also sums to zero. A tail of δ terms at the end of a block equals the negative of the first δ terms by the same involution. Hence H near any block boundary has zero sum exactly when its tiny excess/deficit prefix δ=|H−K| has zero sum.

## No nonempty tiny prefix
Choose p attaining min M, with p^e||q. For e≥2, δ≤(M−1)/2<p^{e−1}, and for all j=1,…,δ−1, T_j≠0 mod p^{e−1} (the congruence needs j≡0 or −1 modulo p^{e−1}). Thus the local p-lift fiber of exponent0 contains only the term j=0 of the tiny prefix. In a cyclotomic relation it would need all p coefficients equal; the other p−1 lifts have coefficient0 while this term has nonzero complementary coefficient1. Impossible. If e=1, δ<p/2 and the injective square-image read selects T_0=0 uniquely modulo p, so again nonzero. This proves δ=0. Therefore Dq|H. The block cancellation proves sufficiency. ∎

The proof genuinely needs the prime-power base; it is not a claim that the naive two-reflection argument works with arbitrary composite fibers. The mechanism is instead a singular-square read, synchronization by gcd, and exact short residual uniqueness. This is a complete finite theorem for the triangular Fourier observer under the named prime-power result, not a proof of Euler's square-plus-prime assertion.
