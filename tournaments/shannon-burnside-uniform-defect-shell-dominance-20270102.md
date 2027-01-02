# Uniform all-shell dominance in tournament Burnside expansion

Actual source [S25 pruned recurrence](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/04-computation/a000568_dp_pruned_s25.py) and [peer asymptotic shell repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798877458865949). The following is a uniform-in-shell result, not merely the next fixed asymptotic term.

Write R_n=A000568(n)n!/2^binom(n,2). A permutation with nontrivial odd cycle lengths l_i=2j_i+1 (j_i>=1), r cycles and total support s, has defect d=s-r=2k, k=sum j_i. Its contribution to R_n is
    (n)_s / (prod_j (2j+1)^m_j m_j!) * 2^(-2kn+C),
where m_j counts the parts j, and the exact constant
    C=(4k^2-r^2+4k+r)/2 + sum_(i<j) gcd(l_i,l_j).
This follows by subtracting the pair-orbit count: among moved vertices the counts are sum (l_i-1)/2 plus the pairwise gcds, and between fixed and moved vertices the orbit loss is (n-s)2k.

At fixed k with 3k<=n, the all-triangle permutation dominates every other type in its shell. More strongly, define
    T_k(n)=(n)_(3k)/(3^k k!) * 2^(-2kn+3k^2+k).
For every n>=144 and every 2<=k<=floor(n/3), the ENTIRE shell sum R_{n,k} satisfies the uniform expansion
    R_{n,k}/T_k(n)
       = 1 + 9k(k-1)/[5(n-3k+1) 2^(4k-6)] + E_{n,k},
       0 <= E_{n,k} <= 1200/n^2.
For k=1 the shell is exactly T_1. In particular R_{n,k}=T_k(1+O(1/n)) uniformly across the full allowed range, even k proportional to n. It is not just a finite-k asymptotic.

Proof: let ell=k-r, the support lost compared with the all-triangle type, so s=3k-ell. Use gcd(l_i,l_j)<=(l_i+l_j)/2: this yields C <= k(2k+r+1), hence 3k^2+k-C>=k ell. The factorial ratio to the triangle type is bounded by (n-3k+1)^(-ell). The number t of parts j>=2 is <=ell and m_1=k-ell-t. The centralizer ratio is
    3^k k!/[prod (2j+1)^m_j m_j!] <= (3k)^(ell+t) <= (3k)^(2ell).
There are at most 2^(ell-1) types at positive ell, by partitioning ell into the positive j-1 from the nontrivial longer cycles; the remaining triangles are fixed. Consequently all ell>=1 together contribute relative at most B/(1-2B), where B=9k^2/[2^k(n-3k+1)], provided 2B<1.

The unique ell=1 type is a 5-cycle and k-2 triangles. Direct gcd arithmetic gives loss constant 3k^2+k-C=4k-6. Its centralizer ratio is exactly 9k(k-1)/5, and its support falls by one. This is the explicit second term. The sum of ell>=2 types is bounded by 2B^2/(1-2B). For k<=n/6, k^2/2^k<=9/8 and n-3k+1>=n/2, so B<=81/(4n). For k>n/6, B<=n^2 2^(-n/6)<=1/n for n>=144 (n^3 2^(-n/6) decreases there and is already <1 at 144). Thus 2B^2/(1-2B)<=1200/n^2 throughout. Also the inequality per individual type follows by the same relative bound for n>=144 (at small n not asserting arbitrary dominance). QED.

Exact arithmetic replay: all 28,628 integer partitions of k=1..30, zero failures in the constant bound or ell=1 exact formula. For example k=3 the next fixed shell has triangle triple (n)_9/162 *2^(-6n+30), 3+5 (n)_8/15 *2^(-6n+24), and 7 (n)_7/7 *2^(-6n+24). The all-triangle type increasingly overwhelms the fixed-defect shell over the real numbers. At dyadic precision this says nothing about dominance: the largest positive powers of 2 can be least significant.

## Archive lenses
- [Pair-overlap support weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) motivates retaining the gcd interaction rather than support alone.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivate factorial centralizer ratios and power-tail control.
- [Tripartite inverse crossover](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) motivates a two-regime bound covering both fixed and extensive defect.

This is a real-valued normalized Burnside shell estimate; not a global 2-adic valuation classification, not a proof of Chan-Pak, and not a replacement for the separate tail at k>n/3.
