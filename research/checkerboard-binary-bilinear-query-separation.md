# Binary bilinear detection of disjoint-pair endpoint checkerboards

Follow-up to the [joint-endpoint Walsh classification](https://github.com/eliottcassidy2000/each-problem/commit/d405f32ce9bbfa13f29924cc4cfcf0563309d53c). Consider the nonzero two-odd-block support after stripping its common scalar. For disjoint endpoint pairs (i,j),(k,l), put a=e_i−e_j and b=e_k−e_l; the normalized symmetric matrix is ab^T+ba^T. A query takes binary vectors u,v and returns u^T(ab^T+ba^T)v. Two distinct questions are whether some read is nonzero over Z or nonzero after reduction mod 2. The latter also detects the integer matrix, but can discard a nonzero even answer. We ask only to detect every checkerboard, not to identify its pair labels or detect arbitrary sums.

## Exact first budgets

| n | over the integers | modulo two |
|--:|--:|--:|
|4|2|2|
|5|2|3|
|6|3|3|

Encode the per-vertex label by digit 2u+v. Optimal banks in the same order are
- n=4, both: 0223,0323.
- n=5, integers: 03320,03023; mod 2: 03230,02303,01233.
- n=6, integers: 011220,021102,012122; mod 2: 022330,032203,013233.

A short exact exhaustive verification: enumerate the 4^(n−1) label words whose first digit is zero (flipping either complete binary coordinate does not affect a read's zero status). For each of the 3 binom(n,4) tests, compute
    (u_i−u_j)(v_k−v_l)+(v_i−v_j)(u_k−u_l).
Assign the word its coverage bitmask and deduplicate masks. The counts of distinct masks including empty are respectively 4,41,281 over Z and 4,26,146 mod 2. No word covers all tests; for the n=5 mod-2 and both n=6 problems exhaustive unordered pairs of masks fail to cover. The displayed words have union equal to the full mask. This implements the optimum checks without searching triplets.

The n=5 mod-2 obstruction also has a direct proof. Regard each label as a point of F2²; a query distinguishes exactly when two pair differences are independent. A four-set can contribute only in a 2,1,1 color pattern, then exactly two of its three pairings are detected. In five sites only the 2,2,1 global color pattern gives a read covering at least seven pairings (it covers eight). Two reads would each need at least seven. But the first such read misses all three pairings on its four non-singleton-color sites, and one additional read can cover at most two of those three. The integer witness works precisely because even nonzero values are retained.

## All-order bounds

For q binary reads, regard a vertex as a word in the four-point alphabet of length q. Fix one endpoint pair i,j. Wherever its label difference d=(d_u,d_v) is nonzero, encode each remaining vertex by L_d(u,v)=d_u v+d_v u on that coordinate. If two of the remaining vertices have equal encoded words, they form a disjoint pair masked in every read. Thus their encodings must be injective. Modulo two each active coordinate offers at most two symbols; over the integers it offers at most three. Consequently for every pair of original words the Hamming distance is at least s=ceil(log_b(n−2)) with b=2 mod 2 or b=3 over Z. Puncturing s−1 coordinates preserves injectivity, so n≤4^(q−s+1). In particular
    q ≥ ceil(log_4 n)+ceil(log_b(n−2))−1.
For more detailed bounds, the label words give a literal four-ary code with that minimum distance, so standard code-size upper bounds apply.

For random independent uniform labels per vertex and query, the two pair differences are independent. Modulo two they are independent nonzero vectors with probability 3/8, so a union bound gives a bank whenever 3 binom(n,4)(5/8)^q<1. For integer detection, a pair difference is zero with probability 1/4; its two axial direction types each have probability 1/4 and its two diagonal direction types each probability 1/8. Among nonzero pairs of differences, the vanishing types are equal axes or opposite diagonals (with either ordering); their total probability is 5/32. Thus integer detection succeeds with probability 13/32 and the analogous bound is 3 binom(n,4)(19/32)^q<1. In either case the minimum is Theta(log n); this is not an exact all-n leading constant.

Three cross-lenses: [pairwise ranking compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) is a contrasting marginal observer; [deck event-piercing](https://github.com/eliottcassidy2000/math/commit/789e86e0a2744ce11a50afc1500e00efbde0df49) motivates covering literal witness events rather than optimizing their means; [lattice/ballot dictionary](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) retains the physical labels before a syndrome read. The [hidden mixed direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) explains the starting blind-marginal obstruction; the present result prices which rank-one observer detects it.
