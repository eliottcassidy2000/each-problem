# Paired Hamilton endpoint observer: independent Gaussian center and shape

Answers the marked ensemble question from Hadamard (Slack 1798917163.110259) and builds on the actual [S107c global Walsh tail and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Let T_n be uniform labeled tournament, A signed skew adjacency, s_i=Σ_j A_ij. Let H_ij count Hamilton paths from i to j (i≠j), W_ij=H_ij/[(n−2)!/2^(n−1)], W=H/[n!/2^(n−1)]. For every fixed finite bank of distinct named vertices,
```
√n(W_ij−1) ⇒ Z_0 + Z_i − Z_j jointly,
Z_0~N(0,2), Z_i~N(0,1) independent for all marks and independent of Z_0.
```
Thus symmetric endpoint pairs have the same random center; the antisymmetric shape is a score-difference Gaussian. For k marks, the zero-sum shape in score coordinates is an isotropic Gaussian of dimension k−1, independent of the center. Its squared Euclidean radius is χ²_(k−1); the squared norm of the full ordered antisymmetric shape divided by 2k has that same law. The result is typical-board, not uniform recovery or Chan–Pak realization.

## Exact anchored Walsh coefficients
Expand W_ij in independent fair edge signs by averaging over all paths with those endpoints. A support F of k edges must be a disjoint union of simple path components. If i or j is internal to a component it cannot occur. If both belong to the same component, only a spanning path can occur. Otherwise let a∈{0,1,2} count marked endpoint components and b count free components. Every free component must have even edge length for its two orientations not to cancel. The endpoint components have forced orientation with no parity restriction. The absolute coefficient (if nonzero) is
2^b/(n−2)_k,
because contracting the forest leaves n−k blocks, the blocks containing i,j are fixed first/last (including isolated vertices), and the other blocks permute freely, giving 2^b(n−k−2)! paths divided by (n−2)!. For k=n−1 only spanning paths contribute; their total degree-energy is 1/(n−2)!.

At degree one the exact term is (s_i−s_j−2A_ij)/(n−2): the first arc leaves i, the final arc enters j, and the edge ij cannot be used at n>2. Degree two supports disjoint from both marks are precisely even-path wedges, with the same signs as the global projection P=1−Σ_v s_v²/[n(n−1)], but with factor 2/[(n−2)(n−3)] instead of 2/[n(n−1)].

## Entire remaining tail
For fixed a,b,k, count supports by specifying which of the two marks are anchored, ordered component lengths, and ordered vertices other than the marks. Their number is at most 4·2^k (n−2)_(k+b)/b!: the number of free vertices in the support is k+b, and permuting the b free path components overcounts each by b!. Lengths satisfy k≥2b+a. Thus energy is at most
4·2^k 4^b (n−2)_(k+b)/(b! (n−2)_k²).
Terms with too many vertices vanish. Use (n−2)_(k+b)≤(n−2)_k(n−2)^b and (n−2)_k≥[(n−2)/e]^k (geometric mean of the first k factors is at least that of all factors, and the factorial bound). Summing over a,b gives a constant-to-k factor times n^{b−k} for sufficiently large n. For anchored supports k≥2 and a≥1, b−k≤−2 for k=2,3 and ≤−ceil(k/2) thereafter. For unanchored supports k≥4, b−k≤−k/2. These are summable geometric tails O(n^−2). In comparing the free degree-two supports with P, removing wedges incident to either marked vertex costs O(n²) terms of magnitude O(n^−2), and rescaling the coefficients of the remaining O(n³) wedges changes each by O(n^−3). Both cost O(n^−2) in squared norm. Hence universally for distinct i,j,
E|W_ij−1−(s_i−s_j−2A_ij)/(n−2)−P|² = O(n^−2).
This controls the actual top-degree remainder; it is not merely an extrapolation based on fixed degrees.

## Limit and independence
The [actual score CLT proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives √n P⇒N(0,2), including an independent Gaussian replacement justification. Remove from P every wedge touching any of the fixed k marked vertices. There are O_k(n²) such wedges, with coefficients O(n^−2), so the scaled discarded L² norm tends to zero by Walsh orthogonality. The remaining score-square polynomial depends exclusively on edges avoiding the marks and is independent of all scores at the marks (each such score uses only incident edges). The marked scores divided by √n converge jointly to independent standard Gaussians: remove the O(k) within-mark signs; every remaining score is a sum of n−k independent fair signs, on disjoint edge banks. Therefore Slutsky and the whole-tail estimate give the claimed joint limit. Pair symmetrization exactly cancels the score-difference component at this fluctuation scale. The centered k-dimensional standard Gaussian scores project orthogonally onto the (k−1)-dimensional hyperplane; its Euclidean radius and angular direction are independent, and sum_(i≠j)(Z_i−Z_j)²=2kΣ_i(Z_i−mean Z)².

Archive lenses: [paired endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [degree-sensitive moments](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [separate score/trace registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). Fixed marked bank only; no claim about high-dimensional joint Gaussian approximation with k increasing with n.
