# A coprime-prime-power augmentation of the joint 67607 lane filter

Source: Euler's four-lane test, Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798867728554999, and the lane restrictions from [Leventhal](https://www.parabola.unsw.edu.au/sites/default/files/2024-05/vol60_no1_6.pdf). The four lanes r=27,131,171,251 modulo M=360 are taken as the input to the algorithm. This is a sieve-prime test, not a prime witness.

## Exact factor
Fix prime k=67607 (trial division up to sqrt(k) verifies primality), and a finite bank L of distinct primes ell not dividing 2Mk, with chosen positive truncations t_ell. Besides the base test that -k*2^r is an M-th power mod p, reject p for all lanes if, for any ell and any 1≤j≤t_ell with ell^j|p−1, 2 is an ell^j-th power mod p but −k is not.

Necessity: if k*2^n+1 vanishes mod p, then -k=2^(−n), so every power-residue subgroup containing 2 must contain -k. This is independent of the lane.

For fixed ell, s=min(t_ell,v_ell(p−1)). Conditional on cyclotomic action and with a primitive ell^s root, the Kummer shifts b,c for 2 and −k are independent uniform in Z/ell^s. The test rejects precisely when v_ell(c)<v_ell(b), with valuations truncated at s. If b has valuation j<s, probability ell^(−j) that c has at least that valuation; if b=0 mod ell^s, probability ell^(−s). Hence survival is
  ell/(ell+1) + ell^(−2s)/(ell+1).
Averaging over s, using P(s≥j)=1/phi(ell^j), gives the exact rejection factor
  R(ell,t)=ell^(−2) * sum_{i=0}^{t−1} ell^(−3i).
Indeed the incremental loss at level j is [ell^(−2(j−1))−ell^(−2j)]/(ell+1), weighted by 1/phi(ell^j).

## Independence proof (finite bank; no Artin conjecture)
Over the joint cyclotomic field F=Q(zeta_{M product ell^t}), the two radicals of exponent ell^t have full Kummer degree ell^(2t). If 2^u(-k)^v is an ell^t-th power in F, valuation at k (unramified in F) forces ell^t|v. Then the real radical of 2 of order ell^t/gcd(ell^t,u) would lie in the abelian field F: unless order 1, its Eisenstein minimal polynomial makes the generated real field nonnormal. This is impossible. The same argument for M shows exactly one loss of a factor 2 in the M-Kummer degree, because sqrt(2) already lies in Q(zeta_M), while every real root 2^(1/h), h>2, generates a nonnormal real field. Valuation at k still forces M|v. Consequently enlarging the cyclotomic field by the new bank does not change the old M-radical degree or its parity condition (which depends only on the cyclotomic action mod 8).

The extensions over F are Galois and have coprime degrees (the M-extension has degree M²/2 with prime factors only 2,3,5), so they are jointly linearly disjoint. In each cyclotomic fiber the new shift pairs are independent and complete, and the old pair has its original parity restriction. CRT makes the cyclotomic actions independent. Chebotarev applied to this finite Galois extension now yields exact prime densities, because the power-residue events are conjugacy-invariant. No statement about an infinite limiting Artin sieve is needed.

Every positive lane-count mass of the original five-bin histogram is therefore multiplied by
  P_L = product_{ell in L} (1−R(ell,t_ell)); 
the zero lane bin absorbs all rejected positive mass. The result proves independence of the entire finite augmented bank, not just pairs.

For L={7,11,13,17,19,23,29,31}, t=2, P_L≈0.9557230896322392. Literal JS prime replay for 7≤p≤10^6, p≠67607 (78,494 primes):
  old histogram [61831,1294,3602,631,11136]
  augmented [62542,1237,3449,601,10665]
  3440 primes rejected by the added bank (711 previously positive, 44.3% of the augmented rejects were not previously required; the exact relevant count is 711). 
Correction: 711/3440≈20.7%, not 44.3%; 711/16663≈4.27% of prior positive prime candidates are rejected. The observed positive-bin survival is 15952/16663≈0.95733, close to the predicted 0.95572. Counts exclude 2,3,5 and k.

## One shared discrete log, not four
In the exact sieve, compute m=ord_p(2) by factoring p−1 (using a segmented factor sieve; no general factoring oracle needed for bounded sieve primes), and d=gcd(M,m). Compute H=2^(m/d), K=(-k)^(m/d). The subgroup <2^M> equals the roots of x^(m/d)=1 in F_p^*, so a lane survives iff K H^r=1. This one exponentiation pair plus a table of order ≤d≤360 tests all lanes exactly. For an admitted reference r0, use one discrete logarithm (base 2^M, order m/d) for j0 satisfying (2^M)^j0=(-k*2^r0)^(-1). Every other admitted r has r−r0 divisible by d, and 
  j_r = j0 + ((r0−r)/d)*(M/d)^(-1) mod (m/d).
This follows by dividing the exponent congruence by d; M/d is coprime to m/d. No other DLP is needed. Mark exactly the arithmetic progressions j≡j_r mod m/d, retaining actual positive exponents. Never mark the exceptional value where k*2^n+1=p itself. If m/d=1, the admitted lane is wholly marked apart from that exception. These exact rejection marks can drive a segmented exponent sieve; remaining positive exponents still require primality certificates. Since n>log2(k) gives a Proth number, a modular witness a^((N−1)/2)≡−1 mod N supplies a short primality certificate by Proth's theorem. There is currently no such new witness for any of the five unresolved multipliers.
