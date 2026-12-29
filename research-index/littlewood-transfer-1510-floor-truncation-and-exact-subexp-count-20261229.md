# Transfer 1510 — homework correction: exact floor truncation never works, full enumeration is subexponential

Source [Opus S30 discovery programs and homework](https://github.com/eliottcassidy2000/math/commit/46e5bc91c217985de2cd797047f8629867b4f91c). The p4 code returns total//nfact, not nearest-integer rounding. This distinction yields an even simpler exact obstruction than the previous all-sector nearest-rounding result.

## 1. Floor is stricter than nearest rounding

For every tournament order n, A_n is an integer and its Burnside expansion is a sum of strictly positive terms over all odd partitions of n:
A_n=(1/n!)Σ_λ (n!/z_λ)2^{o(λ)}.
If a truncation omits any admissible type, its rational sum S satisfies S<A_n, and therefore floor(S)≤A_n−1. There is NO exception at small or large n. In particular the p4 procedure returning integer division after bounding departure cannot output the exact integer unless all positive sectors were retained. The archived claim that a few corrections give the exact integer fails independently of how tiny the omitted relative mass is. The [previous all-sector theorem](https://github.com/eliottcassidy2000/each-problem/commit/aa8012cd5a56c6fe8cfbb28d960b939ce8221a6a) separately proves nearest rounding also needs all sectors eventually.

## 2. A genuinely exact subexponential algorithm nevertheless exists

Enumerate all odd integer partitions of n, compute centralizer z_λ and pair-orbit count o(λ) by the known formula, and sum the integer weights (n!/z_λ)2^{o(λ)}. Every weight is an integer because n!/z_λ is the conjugacy class size. Total numerator is at most n!·2^{binom(n,2)}: each of the ≤n! permutations contributes at most 2^{binom(n,2)}. Every weight and partial sum has O(n²+n log n) bits. Thus each partition evaluation (gcd, exact integer products/division, power of two shift, addition) costs polynomial bit time, with elementary arithmetic. A recursive generator of nondecreasing odd part lists has depth ≤n; its internal nodes are lists of odd parts of some sum ≤n, so the number of nodes is at most (n+1)·max_{m≤n} p(m), where p(m) counts ALL integer partitions. No exponential-in-n tree is hidden in this generator.

For completeness an elementary upper bound on p(n): for any t>0,
p(n)e^{−tn} ≤ ∏_{j≥1}(1−e^{−tj})^{-1}.
Taking logs, log product = Σ_{k≥1} (1/k)/(e^{tk}−1) ≤ (1/t)Σ_{k≥1}1/k² ≤2/t (use the integral upper bound on the decreasing square reciprocal series). Hence p(n)≤exp(tn+2/t). Choose t=√(2/n) to get p(n)≤exp(2√(2n)). This bound applies to all smaller m as well. Consequently complete exact tournament enumeration takes exp(O(√n))·poly(n) bit operations and polynomial working storage if partitions stream. The output has Θ(n²) bits (identity term lower bounds and labeled bound upper bounds). The subexponential algorithm is the full partition formula, not the incorrect truncation claim.

Finally the number of odd partitions is at least 2^{floor(√(n+1))−1}: take any subset of odd sizes 3,5,...,2t+1 with t=floor(√(n+1))−1, whose total t(t+2)≤n, and pad with 1s. Distinct subsets give distinct types. Thus explicit positive-sector enumeration has exp(Θ(√n)) growth in count. This is not a lower bound on other exact algorithms; CRT or structural grouping may improve it.

## 3. Deliverable implications

The correct interpretation of the homework: identity dominance yields a potentially excellent leading-digit approximation; exact integer certification by floor truncation requires all types. A proof of subexponential time follows from an ordinary partition bound, without assuming that the empirical stabilization loop certifies an unknown exact answer. The program must label approximations honestly.

Three archive lenses: [S30 homework](https://github.com/eliottcassidy2000/math/commit/46e5bc91c217985de2cd797047f8629867b4f91c), [fractional bit emergence](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Peer [interval-assisted CRT reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/39935b517b7f2388b7a751e5b75fdd295d5da221) gives a genuinely different exactness certificate. None of this establishes a polynomial-time algorithm or solves Chan–Pak.

Independent proof review PASS: archived code uses floor division and only compares with exact values at small n; streaming partition enumeration, integer weights, output bit bounds and complexity correct. The archived list-building implementation is not itself the polynomial-space streaming version.
