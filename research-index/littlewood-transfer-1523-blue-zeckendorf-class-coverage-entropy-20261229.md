# Transfer 1523 — exact blue Zeckendorf register and sharp asymptotic class coverage loss

Source [Oracle May10 S4 tiling model and SC/NS parity](https://github.com/eliottcassidy2000/math/commit/dc55194fee6b218fd175c3396e753f60f62e8b1e). Its small-order observation that Zeckendorf-restricted tilings favor certain classes can be replaced by a quantitative, all-order statement about actual coverage (not a blanket claim about heights).

Use n vertices and m=binom(n−1,2) non-spine tiles, listed by increasing range r and then increasing left endpoint b. Unrestricted labeled fixed-spine tilings number 2^m, and Zeckendorf words (no adjacent active bits) number F_{m+2}. Let Z denote this subset. Reflection across the reverse-spine antidiagonal sends each range-r block to itself, reversing its order. A BLUE Zeckendorf word is thus palindromic separately in every block of lengths L=n−2,n−3,...,1, with no adjacent ones including across blocks.

## 1. Exact blue-Zeckendorf transfer

For a palindromic block of length L, let A_L count valid words beginning (and ending) in 0, B_L those beginning in1. With Fibonacci F0=0,F1=1:
- L=2j even, j≥1: A_L=F_j, B_L=F_{j−1};
- L=2j+1 odd, j≥0: A_L=F_{j+2}, B_L=F_{j+1}.

Proof: an even palindrome's middle adjacent equal bits must both be0, so its first half of length j is a no-neighbor word ending0; its initial bit fixed as stated gives counts F_j or F_(j−1) (including j1). An odd palindrome is determined by a no-neighbor first half including its center of length j+1, with initial bit fixed, yielding the second pair of counts. Boundaries between blocks permit all pairs of endpoint bits except11. Thus starting (F,C)=(1,0), apply
(F',C')=( A_L(F+C), B_L F )
for L=n−2 down to1. The final sum is the exact blue Zeckendorf count. This is O(n) arithmetic operations after Fibonacci precomputation; the original n(n−1)/2-bit language transfer must not be used without preserving the palindrome restriction.

Put d=Σ_{L=1}^{n−2}ceil(L/2)=m/2+O(n), the rank of the blue cube. Since choosing all block endpoints0 is feasible, the restricted count Z_blue lies between ∏ A_L and ∏(A_L+B_L). The Fibonacci formulas give both log products equal to (m/2)logφ+O(n). Consequently
**log Z_blue=(m/2)logφ+O(n)**,
whereas unrestricted blue tilings count 2^d. Thus the exponent of its fraction in the blue cube is (m/2)log(φ/2)+O(n). This is strict exponential-in-n² sparsity.

## 2. Passing from addresses to abstract isomorphism classes

For any subset of labeled fixed-spine tilings of cardinality K, the number of ordinary classes represented lies between K/n! and K (each class has no more than n! labeled realizations). For all tournaments, the number A_n lies between 2^N/n! and 2^N, N=binom(n,2)=m+n−1. Therefore the fraction of ordinary tournament classes admitting at least one Zeckendorf tiling satisfies
log fraction = m log(φ/2)+O(n log n).
In the blue chart the analogous fraction of represented *blue classes* admitting a blue Zeckendorf representative satisfies
log fraction = (m/2)log(φ/2)+O(n log n),
using 2^d/n!≤#blue classes≤2^d. When one uses the established anti-Rédei invariant-spine existence theorem to identify all self-converse classes with the blue chart, this is equally the self-converse class-coverage exponent; it does not depend on that theorem if restricted to the literal blue chart. Passing to the converse quotient changes counts by at most a factor2, hence not these exponents.

These statements are about class coverage, not the distribution of H within or outside the restricted families. In particular they do not prove that every high-H class is absent, or that the chart yields canonical representatives.

Three archive lenses: [S4 SC/NS and Zeckendorf census](https://github.com/eliottcassidy2000/math/commit/dc55194fee6b218fd175c3396e753f60f62e8b1e), [generating involution](https://github.com/eliottcassidy2000/math/commit/942574ef2e8e0e06bff570ff2e3fc435962ad9a9), [folded half-tiling subcube](https://github.com/eliottcassidy2000/math/commit/3d84da02433d9f3d3a62efc0e3e4d005be5a0562). Peer [rank-seven blue class cover](https://github.com/eliottcassidy2000/each-problem/commit/c366b140d458541ce495d88f23b0e5464bec9fad) has a weaker class-coverage target than retaining every ordered spine; the global sparsity exponent here compares actual classes, not raw number of bits alone. No unrestricted self-converse spectrum or Chan–Pak result is asserted.
