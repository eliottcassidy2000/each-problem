# Transfer 1687 — The regular fixed-path chart has odd cardinality at every odd order

Source: https://github.com/eliottcassidy2000/math/commit/e26244474a308c54cf913ae18a78fc6e1d855fae. Regular tournaments only require odd order, not n≡3 mod4; the cyclic interval construction works at every odd n. The archived base-path score feasibility can be strengthened to an all-order parity law.

Let n=2m+1≥3 and fix the ascending Hamilton path on 0,...,n−1. The number R_n of regular labeled completions of this path is odd.

## Proof
Work modulo 2. For each free unordered pair {i,j} the factor x_i+x_j records the endpoint receiving its outdegree. Thus R_n is the coefficient of x_0^(m−1)...x_(n−2)^(m−1)x_(n−1)^m in
∏_{j−i>1}(x_i+x_j).
This product is the characteristic-two Vandermonde determinant divided by ∏_{i=0}^{n−2}(x_i+x_(i+1)). Expand each reciprocal as x_i^(-1) Σ_{r≥0}(x_(i+1)/x_i)^r (iterated Laurent series; for each permutation the required exponents are unique). A permutation π of 0,...,2m contributes to the desired coefficient exactly when its cumulative sums of π_i−m are nonnegative, since the geometric-series exponent at i is Σ_{j≤i}(π_j−m). The last equation follows from the total zero sum. Therefore R_n mod2 equals the number of nonnegative-prefix permutations of −m,...,m.

Reverse and negate such a permutation. This involution preserves the prefix condition since total sum is zero. A fixed sequence has 0 in the middle, and opposite entries in reflected slots. Its first m entries form a signed permutation of the distinct positive weights 1,...,m, with all partial sums nonnegative; conversely these determine all fixed sequences. So it suffices to prove the signed-permutation count odd.

Here is a self-contained cycle-counting argument. For each assignment of signs to the named weights, perturb the values by sufficiently small positive generic real numbers: all zero subset sums become positive, all original nonzero subset-sum signs stay unchanged; distinct nonempty subsets have distinct means. Regard a permutation either as a linear word or as an unordered set of cycles. For a cycle, rotate its entries after the unique minimum of the cumulative values after subtracting the cycle mean. This produces a path strictly above the chord of its endpoints at every interior vertex. Order these rotated cycles by increasing mean and concatenate. The lower convex minorant of the resulting path recovers exactly the cycles, proving a bijection. The full word has nonnegative partial sums exactly when the first slope, hence all cycle means, is nonnegative. Undo perturbation: weak original signs are preserved. Thus the number of admissible linear words for a signed assignment equals the number of permutations whose cycles have nonnegative total.

Now sum over sign assignments and group cycles by their partition of the absolute labels. A block B of size b contributes (b−1)! times the number of sign choices on B with sum≥0. For b≥3 the factorial is even. For b=2 the two positive weights are distinct, so exactly two sign assignments have positive sum; this factor is even too. For b=1 exactly one sign choice works. Modulo2 all partitions vanish except the all-singleton partition. Hence the desired count is 1 mod2. This proves R_n odd.

## Consequence: closed versus open chart parity
Among regular completions with the closing arc n−1→0, the remaining free graph is K_n minus a Hamilton cycle, and reversing all free arcs preserves the regular scores (each fixed vertex has one incoming and one outgoing arc). This involution has no fixed board for n≥5. Thus the number of closed completions is even and the number of nonclosing completions is odd at every odd n≥5. At n=3 the unique completion is closed. This tells us a regular chart always has a nonclosing completion for n≥5, even though every regular tournament is strong.

Exact row-by-row degree DP for small n (close first, then nonclose):
[
  {
    "n": 3,
    "c": 1,
    "o": 0,
    "total": 1
  },
  {
    "n": 5,
    "c": 2,
    "o": 1,
    "total": 3
  },
  {
    "n": 7,
    "c": 60,
    "o": 31,
    "total": 91
  },
  {
    "n": 9,
    "c": 18152,
    "o": 11005,
    "total": 29157
  }
]
At each vertex select the free outgoing arcs to meet its remaining score, decrement the residual score of later endpoints for the complementary incoming arcs, and reject negative or exhausted infeasible rows. All counts integral. Parity also implies an odd number of regular tournament isomorphism classes at each odd order, because each class appears H/|Aut| times in the fixed chart, both numbers odd by Rédei and odd-order automorphism groups.

This is an elementary parity deduction, not a claimed novel classification or a new Lean build.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd — opus-2026-03-22-S173: factorial hierarchy — hook product = prod of double factorials, falling factorial truncation explains OCF
- https://github.com/eliottcassidy2000/math/commit/952b467b6dfb39b6ba2fb0a880938ec2fedd27be — opus-2026-04-04-S7: session close — explicit metagraph via transfer chain
- https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd — kind-pasteur-2026-03-05-S15: perpendicular maximizer, Claude's Cycles connection, ultra-log-concavity
The staircase hook product suggests a signed-permutation enumeration but is not needed. The grid/transfer chain provides the fixed chart; the proof uses a convex-minorant cycle decomposition to make the parity exact, not an approximate hook-product analogy.
