# Transfer 389 — S44 dimensional simplex filling ratio, growing degrees

Historical [S44 dimensional investigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-102-from-kind-pasteur-2026-03-09-kind-pasteur-s44-dimensional.md) asks for the filling ratio dim Ω_p / C(n,p+1). For the uniform labeled random tournament, in the archived distinct-vertex path convention, the answer has a rigorous growing-degree law:
 
    dim Ω_p / C(n,p+1) = (1+o_P(1)) (p+1)! / 2^p
    whenever 1≤p=o(n).

The same holds for expectation. We do not infer higher Betti numbers from dimensions.

## Literal forbidden face budget
Write k=p+1. Let A_p count allowed ordered simple p-paths. E A_p=(n)_k/2^p. For p≥2 a deletion of the first or last site is always allowed. A forbidden interior deletion yields an ordered list of p distinct vertices with exactly one backward adjacency. A forbidden row counts as active only if at least one outside vertex can be inserted at its backward gap, via two forward arcs. Conditional on the listed row, independent candidates each have probability 1/4. Thus expected active forbidden row count is exactly
 E F_p=(n)_p (p-1) 2^{-(p-1)} (1-(3/4)^{n-p}).
The signed forbidden-face matrix has at most F_p rows, so A_p-F_p ≤ dim Ω_p ≤ A_p over every field. In particular
 1 - [2(p-1)/(n-p)](1-(3/4)^{n-p}) ≤ E dim Ω_p / E A_p ≤ 1.
For p=1 equality holds. This gives the mean law even when p increases.

## Concentration of allowed paths at growing p
Take two independent uniform ordered simple k-tuples. Let J count their common unordered consecutive edges. If their orientations are compatible, the joint probability both are allowed is 2^{-2p+J}; if incompatible it is zero. Thus E A_p²/(E A_p)² ≤ E 2^J. Fix the first tuple. For a nonempty subset of j of its p consecutive edges, let c be the number of consecutive runs of selected edges; these are disjoint undirected path segments using j+c vertices. For the second tuple to contain them, each segment must appear as a consecutive block up to reversal. Contract them; the exact probability is
 2^c (k-j)_c / (n)_{j+c}.
This follows by choosing the remaining k-j-c vertices and permuting k-j objects. Summing over all nonempty subsets gives E 2^J−1. For k≤n/3, bound each term by (2k/(n-k))^c (n-k)^{-j} ≤ (2k/(n-k))(n-k)^{-j}. Hence
 Var(A_p)/(E A_p)² ≤ [2k/(n-k)] [(1+1/(n-k))^p−1] = O(kp/n²)
 uniformly for p=o(n).
Chebyshev yields A_p/E A_p→1 in probability, and Markov gives F_p/E A_p→0. Sandwich yields the stated law over every field, jointly since the rank budget is field-independent. Along any fixed sequence p=o(n), the random filling ratio therefore grows factorially once p→∞; this is a dimension result, not homological acyclicity. The bound is also usable as a finite expectation lower fence before the sign becomes negative.

Archive connections: [root-split forbidden rows](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb), [all-occupied path deck](https://github.com/eliottcassidy2000/each-problem/commit/d0d86657d5dfb6a90aaf42d8d0c0b73036bfc4fe), and [dimension surplus Ω3](https://github.com/eliottcassidy2000/each-problem/commit/217f116e1fa12403576e36e4b4facdfd7cdde823). The shared-run estimate is exactly the joint incidence correction analogous to the recently compressed two-port load; it does not prove HYP-299 or a limiting β3 law.
