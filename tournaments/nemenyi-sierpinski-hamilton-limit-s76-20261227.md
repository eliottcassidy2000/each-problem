# Exact Sierpinski tournament Hamilton growth constant

Source [S76](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f). The archive asks for Sierpinski tournament growth beyond level3. We take the literal lexicographic powers of the directed C3, all labels retained. This answers the asymptotic normalized count; it is not a closed formula for the integer H at each finite level.

Let S_j be skew sign adjacency of the j-th C3 power, n=3^j. Recursively

    S_j = S_1 ⊗ J_(3^(j−1)) + I_3 ⊗ S_(j−1).

Each block is regular. The block-constant subspace carries 3^(j−1)S_1, and the blockwise zero-sum subspace carries three copies of S_(j−1) restricted to zero sums. Hence the normalized nonzero spectrum of S_j/n consists of pairs ±i·3^(1/2−l), with multiplicity 3^(l−1), l=1..j, and one zero. This gives exact finite characteristic data.

Apply [the previously transferred regular Hamilton determinant-at-one result](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6), which itself uses Divoux–Wang Proposition 5.1. That theorem gives H/(n!/2^(n−1))=(1+o(1)) product over normalized pairs (1+sigma²)/(1−sigma²), uniformly in regular boards. Therefore the limit for these Sierpinski powers is

    C = product_(l≥1) [(1+3^(1−2l))/(1−3^(1−2l))]^(3^(l−1))
      = 2.791509888198348... .

Logarithmic expansion gives the equivalent rapidly convergent series

    log C = 2 sum_(h≥1 odd) 3^(−h)/(h(1−3^(1−2h))).

The h=1 contribution is exactly1. Higher contributions positive, so C>e, but C is strictly below the cyclic-interval extremal constant cosh(1)/cos(1)≈2.856. This explains why the recursively threefold family is neither quasirandom nor Hamilton-extremal asymptotically. The tail after l=J of the product is 3^(−J)+O(3^(−5J)), by the geometric leading term and the bound of the cubic logarithmic remainder. The result is a deduction from the earlier determinant theorem, not an independent proof of that theorem.

For any fixed regular odd founder B on r>1 vertices with normalized skew pairs ±i sigma_i, the same decomposition gives the normalized Hamilton limit

    log C_B = 2 sum_(h≥1 odd) [sum_i sigma_i^(2h)]/[h(1−r^(1−2h))].

Again h=1 is exactly1 since 2 sum sigma_i²=(r−1)/r. Thus distinct fixed founders can be compared by their higher spectral power sums; identical spectra have identical limits, though their finite H may differ. This is a precise answer to the archive's Sierpinski growth question and connects to the peer's [marked simultaneous spectral port](https://github.com/eliottcassidy2000/each-problem/commit/c2605be7201722f6596fe60ad099841e513d4603): equal spectrum can leave exact counts apart even when an asymptotic spectral leading term agrees.

The archived I(−1)≤1 and alpha1≥alpha2 claims are false in general; see the [unit signed port](https://github.com/eliottcassidy2000/each-problem/commit/50644d1e8418e5c78cd187c19cecdb2cba3aabd9) and S75's order-nine explicit coefficient counterexample. Neither follows from this recursive regular family.