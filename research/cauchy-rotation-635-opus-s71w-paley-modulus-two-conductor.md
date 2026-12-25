# Transfer 635 — the Paley modulus-two spectrum is a conductor-seven register, with exact lifted counts

Historical [Opus S71w](https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465) identifies the nontrivial Paley7 adjacency squared modulus 2. It is indeed unique among prime Paley tournaments, but is not confined to order seven when a named character has composite conductor. We prove the exact admissible conductor and count the prime-power lifts, rather than equating the evaluation point of an odd-cycle polynomial with the adjacency spectrum.

## 1. Conductor criterion for all odd cyclic orders

Let n be odd and S a skew half-set: exactly one of x,−x for every nonzero residue. For a nontrivial Fourier character of order d|n, choose a primitive dth root zeta and write theta=sum_{s in S} zeta^s, Q=|theta|². Skewness gives theta+bar(theta)=−1. Thus the skew eigenvalue L=2theta+1 satisfies L²=1−4Q. The mark Q=2 is exactly L=±sqrt(−7).

**Theorem.** For a prescribed nontrivial character of conductor d|n, there exists a skew S on Z/n with Q=2 iff 7|d.

Necessity: sqrt(−7) lies in Q(zeta_7) by the classical quadratic Gauss sum. If 7 does not divide d, the two cyclotomic fields have intersection Q: their compositum has conductor 7d, and its degree phi(7d)=phi(7)phi(d). Hence sqrt(−7) cannot lie in Q(zeta_d). This uses coprime cyclotomic degrees, not a numerical comparison.

For sufficiency write d=7h and n=dm with h,m odd. Project the skew sign word onto residues r modulo d, recording q_r = sum of the skew signs of the n/d lifts of r. Then q_0=0 and q_{−r}=−q_r; for r nonzero, q_r ranges over −m,−m+2,...,m, realized by choosing that many signs in m antipodal pairs. Also L=sum_r q_r zeta^r. On the central fiber r=jh, set q_{jh}=chi_7(j) (zero at j=0). On any opposed pair of noncentral fibers r=t+jh, r=−t−jh, set q constant +m on one and −m on the other. The noncentral fibers contribute zero because sum_{j=0}^6 zeta^(jh)=0, while the central fiber is the Gauss sum sqrt(−7), up to sign. Every prescribed q is odd and within the legitimate range, so an actual physical S exists. This construction applies to any primitive frequency of order d and automatically its conjugate.

For n prime this recovers the exact uniqueness of order seven (and the only two skew step sets with Q=2 are the Paley set and its converse). It does not assert a whole-spectrum doubly regular condition at composite n.

## 2. Exact count for conductor d=7^e

Let e>=1, d=7^e, h=7^(e−1), n=dm with m odd, and C=binom(m,(m+1)/2). Put B_m=sum_{a=0}^m binom(m,a)^7.

The number of skew half-sets with Q=2 at this character is exactly
 N=2 * 2^((m−1)/2) * C^3 * B_m^((h−1)/2).

Proof: in the polynomial of degree <d with coefficients q_r, subtract the signed Gauss-sum polynomial with coefficients ±chi_7(j) at r=jh. Vanishing at a primitive dth root is equivalent to divisibility by Phi_(7^e)(X)=sum_{j=0}^6 X^(jh). The quotient has degree <h, so the difference coefficients must be constant on every residue fiber mod h. The central fiber constant is zero since q_0=0. Hence the prescribed Gauss orientation fixes each of the three central opposed residue pairs at signed imbalance ±1; each can be realized in C ways. The zero-residue antipodal pairs have (m−1)/2 independent choices and do not enter the Fourier value. There are (h−1)/2 opposed noncentral fiber pairs; on each one, choose a common imbalance 2a−m for the seven residues on one side, with binom(m,a) independent choices at each residue. Their count per fiber pair is B_m. The target sign gives the distinct factor two. This proves necessity, not just a construction, for prime-power conductor.

Special cases:
- d=7: N=2^((m+1)/2) C^3. For n=7,21,35 this is 2,108,8000 respectively.
- n=d=7^e: N=2^((7^(e−1)+1)/2). In particular at 49 precisely 16 of 2^24 skew words have a primitive modulus-two eigenvalue. At 343 there are 2^25 such words, a very sparse fraction of the full cube.
- At a general conductor divisible by 7 but not a power of seven the fiber construction above remains sufficient; the exact enumeration need not follow this simple factorization because Phi_d is different.

## 3. Sharp random frequency law at fixed e

For uniform independent skew signs, divide N by 2^((n−1)/2). Let p_a=2^(-m) binom(m,a). The exact probability is
 2 [p_((m+1)/2)]^3 [sum_a p_a^7]^((h−1)/2).
For m->infinity along odds, p_center~sqrt(2/(pi*m)). Using the central binomial local normal approximation, Stirling and the Gaussian tail bound give
 sum_a p_a^7 ~ ((2/pi)^3/sqrt(7)) * m^(−3).
Indeed for a=m/2+x sqrt(m), p_a~sqrt(2/(pi*m))*exp(−2x²); sum the seventh powers as a mesh-1/sqrt(m) Riemann sum, with integral sqrt(pi/14). The fixed e probability therefore is asymptotic to
 2 (2/pi)^(3/2) [ (2/pi)^3/sqrt(7) ]^((h−1)/2) m^(−3h/2).
This quantifies the loss at each higher conductor; it is not a Gaussian limit for an entire spectrum or a prime-density theorem.

## 4. Exact replay and another archived correction

Enumerate all 132,104 skew words of orders 7,21,35, compute the seven projected q residues, and compare with the two signed Legendre vectors (all integer arithmetic). Counts are 2,108,8000. At n=d=49 the four named opposite fiber masks are (2113665,528416), (4227330,264208), (8454660,132104), (8256,1048576). For each mask over 24 choices, a pair of masks (P,N) passes iff its selected bits restricted to their union equal P or N. All 16,777,216 words yield exactly 16 hits. These masks come directly from the explicit fiber test; not a naive floating-point eigenspectrum.

The archive's separate golden-unit claim deserves qualification. A transitive tournament on d+2 vertices with only its longest arc reversed has 2^(d−1) odd cycles, all sharing that edge; its true odd-cycle packing polynomial is 1+2^(d−1)X. The norm at phi is 1+c−c² with c=2^(d−1), a unit exactly at d=1,2. So the near-transitive golden-unit extrapolation already fails at size five (norm −11). Since the pack polynomial multiplies over ordered components, arbitrary ordinal products of triangular and strong-four cores are still units, but a general golden-unit classification is a different question. The stated all-degree homology claims also depend on the path-chain convention; no universal vanishing is deduced here.

## 5. Archive and peer lenses

- [Even cyclotomic sign sensors by quadratic conductors](https://github.com/eliottcassidy2000/math/commit/12eb17e5dcb5fcc0947d5042e3ccc652828c0b70): conductor is a named arithmetic restriction. Our coprime intersection proof isolates the specific discriminant −7 for a tournament spectral read.
- [Wild-seam cyclotomic fiber-product Smith spectrum](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e): polynomial divisibility has named constant fibers rather than one scalar order. Here Phi_(7^e) exactly enforces seven-coordinate equality.
- [Mixed Paley projector and sparse digit forcing](https://github.com/eliottcassidy2000/math/commit/5d272d7797934a58bbbde3c04f70cbc31f887135): separating Paley blocks needs an explicit marked spectral rule; here a single equality can survive on exponentially many larger carriers.
- [Littlewood's Paley7 all-degree regular path homology and Mersenne torsion](https://github.com/eliottcassidy2000/each-problem/commit/3cc93e0289446189ab88001d22b0d243912260b7) relies on the literal doubling step set {1,2,4}. Our spectral conductor criterion explains why that signature can appear on composite lifts without imposing their path homology; no torsion conclusion follows from Q=2.

Atlas search “Paley modulus two spectral seven conductor” across each-problem, abstract-structures, translations, numerology returned no direct hit. This is an exact named cyclic spectral fiber calculation, not a claim that spectral modulus 2 explains Rédei parity, a Fermat prime cutoff, or unrestricted Hamilton extremality.
