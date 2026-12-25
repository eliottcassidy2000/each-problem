# Mixed-count first returns sharpen the reflected-word obstruction

Use the same affine line Y=1−X and first-return convention as the [balanced-return note](https://github.com/eliottcassidy2000/each-problem/commit/17d1eaa11c1ae21036429e046484174ddb504340), but retain every first return of length at most 21, including those with a count other than one third. The exact exponential base for the concatenation bank **at one-third total count** is 1/z_*≈1.64443545. After the 011 entrance used in [Plasma's example](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/reflected_words.tex), this gives an upper bound of approximately 0.13911703 on the possible exceptional fixed-count concentration exponent (for tolerance <1/6). The earlier balanced-block bound was 0.25140591. Neither is claimed sharp for all reflected words.

For each allowed length l and odd count k, let a(l,k) be the first-return count. The complete nonzero bank is below: each row gives l, the first k, and consecutive counts.

    3  1   2
    7  2   2
    9  3   2 2
    10 3   2 2
    11 3   4 4 10
    12 4   4 10 4
    13 4   10 18 40
    14 4   6 14 36 24
    15 4   6 24 60 130
    16 4   2 20 54 118 90
    17 4   2 30 82 190 396 8
    18 5   18 72 198 390 338
    19 5   16 108 294 626 1224 92
    20 5   8 94 290 744 1292 1256
    21 5   8 92 402 1082 2190 3816 546

To replay the table, use the earlier exact integer loop for n=1,…,21, drop the final requirement k===n/3, and increment a(n,k) instead of the scalar count. Define
     
    P(z,u)=Σ a(l,k) z^l u^(3k−l),   P(z_*,u_*)=1,   u_* ∂_u P(z_*,u_*)=0.
     
There is a unique positive solution. For each u the first equation uniquely defines z(u). As u→0 or ∞, z(u)→0 because the bank has both negative and positive charges 3k−l. The implicit curve in (log z,log u) is strictly concave: the curvature of log z as a function of log u is the negative weighted mean square of the derivative of l log z+(3k−l)log u, divided by the positive mean length. The square cannot vanish on both the neutral length-three block and the negative length-seven block. Thus the unique maximum gives the stated system. Solving the scalar monotone equations gives u_*≈0.6289758984 and z_*≈0.6081114329.

For the exponential upper bound on this bank, give each individual code block probability z_*^l u_*^(3k−l). The probability of any concatenation with total (n,n/3) is z_*^n, and their cylinders of infinite independent blocks are disjoint since lengths are positive and the first-return code parses uniquely. The count is at most z_*^(−n).

For the matching exponential lower bound let μ be the mean block length, choose multiplicities near (n/μ) times the block-type probabilities, and round all of them to integers. This incurs bounded errors in total length and count. Correct the errors exactly by changing multiplicities of types (3,1) and (7,2), whose determinant is −1. Both multiplicities grow linearly, so the correction preserves nonnegativity. All arrangements and choices among the a(l,k) code blocks are different words. Stirling's formula for the resulting multinomial count with those multiplicities gives log count = −n log z_*+O(log n); the log u_* term cancels at the exact total count. Hence the exponent is exact for this finite bank. Comparing with the full binomial slice after the three-letter entrance gives ln 3−(2/3)ln 2+ln z_*. This argument uses syntactic prefix renewal but counts actual residue cylinders.
