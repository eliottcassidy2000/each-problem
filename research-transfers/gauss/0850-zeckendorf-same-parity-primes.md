# Transfer 850: exact same-parity two-digit Zeckendorf prime restriction

Source [Opus S90bn](https://github.com/eliottcassidy2000/math/commit/c49fc6537bee425a54023a6bcd16f930a940f0ff), Fibonacci-Lucas interleaving. Use F_0=0,F_1=1,L_0=2,L_1=1; the first Lucas values 7,11 are L_4,L_5.

For n≥3, F_(n+1)<L_n<F_(n+2), since L_n=F_(n+1)+F_(n−1), and F_(n+2)−L_n=F_(n−2)>0. More importantly, this identity is exactly a two-digit Zeckendorf representation: positions n−1 and n+1 are nonadjacent. For representations F_i+F_j with i>j≥2, i−j≥2, and i,j of the same parity, a prime value can occur *only when i−j=2*, hence only at Lucas numbers.

Proof: put a=(i+j)/2, b=(i−j)/2, so a>b≥1. The addition identities (from Binet) give
F_(a+b)+(-1)^b F_(a−b)=F_a L_b,
F_(a+b)−(-1)^b F_(a−b)=F_b L_a.
If b is even, the target sum is F_a L_b, both factors >1 since a≥4 and b≥2. If b is odd ≥3 it is F_b L_a, both factors >1. The sole remaining case is b=1, giving F_1 L_a=L_a. Conversely every prime Lucas number L_a with a≥3 supplies such a representation. The opposite-parity case is not classified by this factorization.

One more necessary restriction: for L_a prime with a≥3, a must be a power of two or an odd prime. If a has odd factorization a=d m with odd m>1 and d≥2, then L_d divides L_a: if α=φ^d and β=ψ^d then α^m+β^m has factor α+β, and the remaining symmetric quotient is integral. The quotient exceeds 1 because L_a>L_d for a>d≥2. If a is an odd composite choose d a proper odd divisor ≥3; if a is even and has an odd factor choose d its nontrivial power-of-two part. This leaves the stated possibilities. Thus same-parity sparse Zeckendorf primes ≤X have a direct candidate index bank of odd primes and dyadic powers up to O(log X), rather than a quadratic pair-of-indices search. No claim that infinitely many such primes occur.

The [Cauchy factorial-Mersenne classification](https://github.com/eliottcassidy2000/each-problem/commit/9d505091375271c9e6a2539c5b98865f0c739124) is a complementary example where a literal factorization controls a sparse numerical coincidence. This result uses exact digit positions and their parity and does not assert Φ geometry forces primality.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1535f6ebe5240452cff20e769822c225aee827f0 — opus-2026-06-03-S572: THM-398 formalizes C'=>LRC + dominance-dodge + interval criterion; residual = all-short equidistribution (HYP-2103)
- https://github.com/eliottcassidy2000/math/commit/a8562d3b78f290de931577c5974dd07aac20b163 — oracle-2026-06-01-S553o: the almost-lonely theorem (at most one near, max_t #far >= n-2); honest n=14 counterexample locus (HYP-2058)
- https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2 — opus-2026-03-06-S29: w_2 at n=9 invariant extraction + penalty hierarchy
