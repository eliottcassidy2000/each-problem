# Every migrating-clock cylinder contains arbitrarily deep composite subcylinders
Archive pass 243: [S309 migrating clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/MIGRATING_CLOCK.md). Its physical repeated module gives X_n=15360·1611^n+19^(n+1). For n=6t define H_t=15360 A^t+19 B^t, A=1611^6, B=19^6, C_t=H_t/7. The archive proves C_t is a 7-adic isometry, C_t≡6+2t mod7, and gcd of a particular v7=1 subfamily is1. We strengthen local/global complementarity to an exact all-progression divisor law and arbitrarily many forced large factors INSIDE ANY prescribed 7-adic cofactor cylinder, by elementary finite-order transport, no S-unit theorem or prime conjecture.

## 1. Exact gcd of every progression
The two summands of H_t are coprime for every t≥0 (coefficient/base primes of 15360·1611 and 19 disjoint). Consequently H_t is coprime to AB, and to 15360. For t0>0,L≥1,
gcd_{j≥0} H_(t0+Lj)=gcd(H_t0,A^L−B^L).
Indeed first two terms give this by subtracting B^L H_t0 from H_(t0+L); the remaining factor 15360 A^t0 is a unit modulo H_t0. Conversely this gcd divides all terms because A^L≡B^L modulo it. Same formula for t0=0 and j≥1: A^L,B^L are units modulo any common divisor of the tail, so the two-term recurrence with invertible constant term recovers H0 (or use two consecutive terms and reverse the equality). Divide the gcd by7 for C_t. In particular t≡0 mod7^k, k≥1, has cofactor gcd1 for EVERY k: H0=7·13³, A≡1,B≡−1 mod13, 7^k odd so 13∤A^(7^k)−B^(7^k). On this same cylinder v7(H)=1.

## 2. Elementary nested forcing theorem
For ANY initial arithmetic progression t≡t0 modL, any bound P, any J≥1, there exists a further nonempty progression on which every t≥1 has C_t divisible by J distinct primes all >P and different from7. In addition preserve any prescribed finite prime valuations that hold at a chosen starting term t1.
Proof: include in finite set S all primes≤P, 7, primes of 15360AB19, and primes whose valuations to retain. At a current baseline positive t1 in existing progression, for each p∈S not dividing the bases let e_p=v_p(H_t1). Replace L by common multiple of L and the multiplicative orders of A,B modulo p^(e_p+1). The resulting progression of t1 preserves each such valuation exactly. Primes dividing base/coefficient never divide H, so those valuations already fixed. Since H grows strictly to infinity, along this progression its contribution from S is constant and eventually the value exceeds it. Choose a new prime divisor ℓ∉S of such a term, add it to S and use that term as next baseline. Iterate J times. This is constructive by exact modular orders and finite factorization (no claim of efficiency). Newly imposed periods preserve all old constraints, including t mod7^k and v7. The exact result is a congruence progression of PHYSICAL outputs, not a cardinality inference from density.

Consequently exponent sets with bounded number of distinct prime factors of C_t are nowhere dense in the profinite topology on positive integers: every AP contains a subprogression disjoint from them, indeed one on which all terms have J large factors. The same holds relative to any 7-adic cylinder of C_t by archive isometry. In particular any desired unit 7-adic cofactor residue can coexist with arbitrarily many forced large prime factors, even when the ambient cylinder has no fixed common divisor. This does NOT exclude infinitely many prime cofactors on a sparse exponent set.

## Literal modular bank
Starting t≡0 mod7 (exact valuation1), computed nested congruences giving factors 11,13,107,167,191:
- 11: t≡21 mod 35
- 13: t≡56 mod 70
- 107: t≡1176 mod 3710
- 167: t≡112476 mod 307930
- 191: t≡4115566 mod 5850670
Final t≡4115566 mod 5850670; modular exponentiation verifies all five factors at baseline and at one period later, and both A^L,B^L=1 mod each listed prime (period constructed as common multiples of orders). H_t≡42 mod49 since t≡0 mod7. Every C_t on this bank has these five factors and the preserved unit residue mod7. Actual large integers need not be materialized to certify the physical migrating-clock outputs.

## Three archive lenses and peer
- [kind-pasteur:2026-03-23:S20de](https://github.com/eliottcassidy2000/math/commit/69107ad2b30611916ff0e9b0d0fa39ede635f791): full complement mask preserves grid reflection while changes actual tiling. Here retaining residue under a period preserves precisely the requested arithmetic read, while integer cofactor factorization can acquire new structure.
- [opus:2026-06-03:S570](https://github.com/eliottcassidy2000/math/commit/c5ed6acc155afeb63ae5862d49ba139bb43b4638): LRC 64-class transversal modular coverage is not the exact target selection. The full 7-adic isometry likewise coexists with arbitrarily hostile composite subcylinders, even gcd1.
- [klein:2026-07-09:S202](https://github.com/eliottcassidy2000/math/commit/63beba7704fd26b55391fdee0785fbabb210bcfd): disjoint versus overlapping cover transport; our divisibility constraints are not assumed independent CRT events on the exponent. The nested common-order period explicitly preserves all previously imposed factors and valuations, avoiding incompatible phase guesses.
- Euclid S6034 RH missing-bit criterion separates compatible alias gluing from prime-specific truth. Here exact all-depth unit-cofactor alias coverage is similarly a structural theorem but cannot determine primality; the composite progression proves the distinction without invoking an unverified prime distribution.

Chan–Pak remains open. This is an exact hostile companion to the physical unbounded migration clock, not a new obstruction to arbitrary nonuniform returns.
