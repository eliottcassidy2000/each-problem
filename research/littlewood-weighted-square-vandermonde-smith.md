# Smith factors of the weighted square-Vandermonde read

This extends the [KPS S28 top-coefficient matrix](https://github.com/eliottcassidy2000/each-problem/commit/472a051a9e9fb8ce20d2e82ff343bf786765340d) from field ranks and the unweighted-residual case to all positive integer residuals m. It concerns the integral linear read, not the optimal decoding of individual tournaments.

## Exact factors

For V(q,j)=q^(m+2j), 1<=q<=K, 0<=j<D, set r=min(K,D). For each prime p, start with an empty list. At step j=0,...,r−1 pick an unused q_j minimizing

    e_j(p) = m v_p(q_j) + sum_{i<j} v_p(q_j²−q_i²).

The j-th Smith factor (indices starting at zero) is the product of p^e_j(p). Only p<=2K−1 matter (for K=1 there are none). Ties can be broken arbitrarily. The algorithm needs only valuations of single row weights and pair differences, not determinants; per prime the costs update in O(Kr) operations given the pair valuations.

Proof: replace powers of X by the monic Newton basis with j-th polynomial prod_{i<j}(X−q_i²). This is an integral unimodular column change. Over Z_(p), clear column j below its pivot using the pivot row. The pivot divides the remaining entries by its minimizing property. Previous eliminations have not changed column j or later columns on the remaining rows: each earlier pivot row is zero in every such column. The pivot row at j is also zero in all later columns. If K<D then the excess Newton columns can be formed with the product of all K selected roots, and are zero. The minimization scores are nondecreasing, since removing the minimizer and adding a nonnegative pair cost cannot decrease the minimum. This diagonal therefore is already Smith-ordered locally. Local determinantal divisors determine the integral factors independent of tie-breaking. For p>2K−1 every row and pair difference is a unit.

A second form is exact without pivoting: the k-th determinantal divisor is the gcd over k-element subsets Q of [1,K] of

    (prod_{q in Q} q^m) * prod_{a<b in Q} (b²−a²).

For each fixed row set all minors have this factor because the remaining determinant is an alternating integer polynomial in the squared row labels. The first k columns attain it. Hence minimizing prime by prime is exact. The Newton proof shows that all the consecutive minima for a prime can be realized in one nested flag.

## Finite check

K=D=4, m=3 yields (1,24,360,241920). At p=3, greedy pivots can be 1,2,4,3, not 1,2,3,4. A fixed natural-order factorial correction would give a different answer. Exact determinant replay compared cumulative greedy valuations against all minors (25,095 comparisons before taking minima) for 1<=K<=6, 1<=D<=5, m in {1,3,5}, and p in {2,3,5,7,11}.

## Archive coordinates

- [Kaprekar order/read distinction](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902): a canonical-looking ordering need not preserve the quantity read; here sorting labels numerically is not the correct local triangularization.
- [Pair-interaction staircase](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5): the triangular pair count becomes a nonuniform valuation sum rather than one equal charge per pair.
- [Object, dimension, depth](https://github.com/eliottcassidy2000/math/commit/a4ad4118853a69066842edfe9fc0dcd8665b281e): separate the row label, the rank, and the depth of visibility; the p-primary profile gives all three their own coordinates.
- [Marked integral lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) supplies the common-Newton-basis operation. Here minimal valuation, not a preassigned factorial, selects each pivot.
