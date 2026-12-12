# The perfect-matching register needs exactly k bits on 2k marks

The [closed radial inverse](https://github.com/eliottcassidy2000/math/blob/78efc32753df6bbaae9e59285c112e9f785d89f9/research/balanced_split_matching_closed_inverse_dyadic_precision.md) gives the sharp budget at single-run binary orders. A different recursion removes the extra digits at all other orders. For arbitrary integer balanced-split weights on 2k marks and any t≥1, the full perfect-matching totals modulo 2^(t+k−1) determine every weight modulo 2^t. For parity this is sharp, even for binary histograms. It is also sharp for arbitrary signed weights and any t, by scaling the constant-weight obstruction.

## Contract one matched pair, keeping its two lifts together

Fix an edge uv. Restrict to full matching queries containing uv. After deleting u and v, these are exactly all perfect matching queries on the 2k−2 remaining marks. A smaller unordered balanced split B|C inherits weight

    z_(B|C) = x_(B+u | C+v) + x_(B+v | C+u).

Indeed only splits crossing uv contribute, and there are exactly these two lifts. For k≥2 the two are distinct. So the restricted data are the smaller matching register applied to z. Recursing at target precision t+1 recovers z modulo 2^(t+1), because its input precision is still (t+1)+(k−1)−1 = t+k−1.

Run this argument for the needed uv. The sums z are precisely the edge sums x_S+x_T on the quotient Johnson graph of unordered balanced splits, whose edges exchange one mark on each side. Each split S=A|B lies in a triangle: fix a∈A and two distinct b,c∈B and use A, A−a+b, A−a+c as the three displayed halves. They are distinct even after quotienting by complement and pairwise differ by a single exchange. Hence

    2x_S = (x_S+x_T) + (x_S+x_U) − (x_T+x_U).

One division by two recovers x_S modulo 2^t. The base k=1 has one weight and one matching, so no precision cost. This proves the result constructively with one binary carry per contraction depth, using no factorial division, binomial valuation, or symmetry averaging.

## Sharpness and odd primes

Every full matching crosses 2^(k−1) unordered splits. The zero and all-one histograms therefore agree modulo 2^(k−1) but not in parity. For target modulus 2^t, compare zero with the constant histogram of weight 2^(t−1): the reports agree modulo 2^(t+k−2) but the weights differ modulo 2^t. 

The same recursive inverse works modulo any odd modulus with **no precision loss**, because 2 is invertible. Equivalently the integer matching matrix has only powers of two as nonunit Smith factors, with largest factor exactly 2^(k−1). This does not determine all its Smith multiplicities. The proof identifies the source of the dyadic defect: quotienting by complement leaves a triangle of paired lifts at each depth, and each triangle recovers exactly one missing carry.
