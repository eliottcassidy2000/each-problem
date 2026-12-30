# S26 transfer: no proper additive truncation of tournament Burnside terms is exact

Source https://github.com/eliottcassidy2000/math/commit/77c59ff651e63dd3b199f5bcf64505f1b065a0d2. The archived perturbation expansion is useful for relative error, but asks when retaining a few positive conjugacy terms might give the exact integer A000568. The answer is never once n≥6, even with nearest-integer rounding. This is a stronger obstruction than just comparing a fixed number of low-support corrections.

For an odd partition λ of n, let m_l be its multiplicity of odd length l. Its normalized Burnside contribution to the integer is
    B_λ=2^{e(λ)}/z_λ,
    e(λ)=Σ_i(λ_i−1)/2+Σ_{i<j}gcd(λ_i,λ_j),
    z_λ=∏_l l^{m_l}m_l!.
The first exponent counts internal unordered-pair orbits of each odd permutation cycle and cross-cycle pair orbits; orientations can be chosen independently because odd-order permutations never interchange endpoints of an unordered pair. Even partitions contribute zero. The sum of B_λ is A000568(n).

## Every allowed conjugacy type contributes at least one, apart from λ=(3),(5)

Group equal lengths. The factor for m copies of l is
    J(l,m)=2^{m(l−1)/2 + l·m(m−1)/2}/(l^m m!).
Between different lengths l,k there is the further factor 2^{m_l m_k gcd(l,k)}.

For l=1, J≥1 since 2^{binom(m,2)}≥m!, by multiplying 2^j≥j+1. For odd l≥7, 2^{(l−1)/2}≥l (start l=7 and double every two steps), and 2^{l·binom(m,2)}≥m!, hence J≥1. For l=3 or5, J(l,2)≥1 directly: J(3,2)=32/18, J(5,2)=512/50. Increasing m multiplies it by 2^{(l−1)/2+lm}/[l(m+1)]>1 for m≥2. Only a singleton group l=3 or5 can have J<1, with values 2/3 and4/5. If the partition has at least two distinct lengths, one cross-group factor alone contributes ≥2, which pays both possible singleton losses since (3/2)(5/4)=15/8<2. Otherwise the only exceptions are the isolated partitions (3) and (5). This proves the all-order statement by elementary positive factors.

Consequently for n≥6 the sum of ANY proper subset of the nonzero terms lies at least 1 below the integer A000568. Neither flooring nor nearest-integer rounding can recover it from such a subset. For a fixed finite selection of cycle types, the omitted absolute mass actually diverges exponentially. This result does not rule out an algorithm that aggregates many terms symbolically, uses exact modular arithmetic, or reconstructs the integer by a genuinely different formula.

## Uniform absolute error bound
Let k be the number of parts. Since gcd≥1,
    e≥(n−k)/2+k(k−1)/2=n/2+k(k−2)/2.
Also z≤(n/k)^k k!≤n^k. Thus for every odd partition
    log₂ B_λ≥n/2 + k²/2 − k(1+log₂ n)
               ≥n/2 − (1+log₂ n)²/2.
The omission of even the *smallest* allowed term costs at least the latter exponential. It grows as 2^{n/2−O(log²n)}, despite the relative error of low-support truncations tending to zero. This bound retains precisely the unnormalized numerator and factorial denominator; the perturbative ratio does not.

In fact the quadratic logarithmic correction has asymptotically the right coefficient along an infinite subsequence, by the prime number theorem (or merely enough distinct primes in dyadic intervals): choose k distinct odd primes in [2^k,2^{k+1}] for large k, and n their sum. Every cross gcd=1, z their product, so log₂ B≤n/2+k(k−2)/2−k²=n/2−k²/2−k. Since log₂ n=k+O(log k), this gives min B≤2^{n/2−(1/2+o(1))log₂² n} along that subsequence. Combined with the universal lower bound, the leading log² coefficient cannot be improved uniformly. No all-n minimizer classification is asserted.

## Exact small replay
Enumerated every odd partition through n=40, computing e via integer gcd and comparing BigInt 2^e against the exact z. There are 8,696 partitions including all n=1,…,40; precisely the two exceptions above. At n=8 the minimum contribution is λ=(3,5), 16/15; n=15 the minimum is λ=(3,5,7), 512/105; n=40 the minimum is λ=(7,9,11,13), 2^24/9009. These are replay results, not asserted generic minimum formulas.
Archive lenses: https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4 (chain-coarsened danger counts), https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0 (reverse-Markov max-gap read), https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8 (reciprocal/product equality). The atlas reciprocal exterior budget distinguishes a normalized certificate from absolute extraction. Lagrange's current sector and coefficient gap work similarly separates an absolute precision from a normalized leading jet (https://github.com/eliottcassidy2000/each-problem/commit/15e1609eef3ca71b1081180899041afb9303142d); the Burnside example is positive so no cancellation rescue. No claim of a polynomial-time exact A000568 algorithm.
