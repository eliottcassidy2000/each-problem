# Rank-one caps can tie the third run and still give adjacent odd outputs

In the notation of the [double-menu question](https://github.com/eliottcassidy2000/each-problem/commit/d888952ccddabea9739acd0dc7ddc5ef23745999), take these two rooted order-seven caps, root 0, outgoing bit rows:
- A: 2,52,25,99,73,21,39.
- B: 64,41,83,21,35,77,26.

The root's out-to-in cross edges are respectively (1,2),(1,4),(1,5) and (6,1),(6,3),(6,4). Both have matching number one. Both are strong: each cap is a tournament and each vertex reaches the root and is reached from it (verify from the given rows).

For one output color the skeleton coefficients at j=1,2 are (113,63) and (115,63). For two colors the coefficients at j=1,2,3 are (1444,1514,486) and (1460,1522,486). So H(A[U])=63 Q_U(2)−13 H(U) and H(B[U])=63 Q_U(2)−11 H(U). On every nonempty transitive seed they are adjacent odd values, 63·2^k−13 and 63·2^k−11, and the third-run coefficient is *identically 486* in both.

Replay: for each permutation of the six exterior vertices form a polynomial as the product over its gaps of e+fz, where e is 1 on an exterior directed pair or exposed end and f is 1 if a nonempty root-run can go in that gap. For two colors, sum the product of the two gap polynomials over every split of every permutation, treating an empty word as a single optional run (1+z). The j-th coefficients are the stated counts. The search sampled order seven; no claim of first possible order or maximal width.

Equal leading third-run coefficients do not by themselves give an adjacent nested menu. In fact for any *fixed* two choices of outer caps whose one-color profile is a positive integer multiple of Q(2) plus a multiple of H, the difference on transitive seeds is still a linear combination of 3^k,2^k,1. It takes a fixed value infinitely often only if the first two coefficients both vanish. The present witness closes the first tie, not the second one.
