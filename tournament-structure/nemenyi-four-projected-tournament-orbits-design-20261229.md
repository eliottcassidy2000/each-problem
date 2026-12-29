# Four physical projected tournament orbits are necessary and sufficient for a spherical 4-design

We extend the [two-orbit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/294c894d65037524bd1421605328548840dff282) and distinguish this physical family from the peer's [0,±1 circulation rays](https://github.com/eliottcassidy2000/each-problem/commit/0bf99b9f68471dfb976861354430142040911c60), which need three orbits.

Use the same twelve canonical binary tournament masks, project y=(5I−BᵀB)x, normalize, then symmetrize by converse. A positive mixture of exactly four relabeling orbits r=0,2,4,8 with respective weights (675,1053,1183,289)/3200 matches the sphere in the six-dimensional cycle space through degree four. Antipodality gives odd moments. The covariance of each orbit is the cycle projector divided by 6 (the real circulation representation is irreducible, or use the same incident covariance argument from transfer 1229 since row sums vanish). For the fourth moments, exact full tensor replay: enumerate all 715 multisets i≤j≤k≤l from the ten physical arc coordinates, get integer moment sums of y_i y_j y_k y_l over all distinct relabelings. Let d_r=orbit size·||y||⁴, p_ij=5δ_ij−(BᵀB)_ij, W_r integer weights above. Check
Σ_r W_r M_r(i,j,k,l)/d_r = 3200(p_ij p_kl+p_ik p_jl+p_il p_jk)/1200.
All 715 rational identities checked with integer cross-products.

For necessity, three entries suffice: indices (0,0,0,0), (0,0,1,1), (0,0,1,4) in lexicographic edge order. Sphere numerators over 1200 are (27,11,−5). The table gives raw moments A,B,C over d:
| mask | d | A | B | C |
|---:|---:|---:|---:|---:|
| 0 | 300000 | 4920 | 2360 | 600 |
| 2 | 324000 | 7848 | 2984 | -2360 |
| 4 | 2028000 | 46776 | 20408 | -10920 |
| 5 | 324000 | 7848 | 2984 | -2360 |
| 8 | 3468000 | 97656 | 29048 | -7720 |
| 9 | 2028000 | 46776 | 20408 | -10920 |
| 10 | 3468000 | 74616 | 30328 | -14120 |
| 11 | 324000 | 7848 | 2984 | -2360 |
| 12 | 5292000 | 84024 | 52792 | -16680 |
| 40 | 1764000 | 35688 | 12904 | -5560 |
| 41 | 5292000 | 84024 | 46392 | -19880 |
| 76 | 1500000 | 15000 | 15000 | -5000 |
Form the integer residual vector v_r=(1200A−27d,1200B−11d,1200C+5d). Every distinct triple (220 tests) has nonzero determinant except those containing two of {2,5,11}, or both {4,9}, or one mask from {2,5,11} together with 0 and 10. The first two groups reduce to at most two distinct rows, already excluded. For the only remaining residual pattern, v_10 = 4 v_0 + 7 v_2, and v_0,v_2 are independent. No nonnegative nonzero combination of these three is zero (dividing by positive row denominators only rescales coefficients). Thus three orbits are impossible and four is sharp. This is a result about the projected tournament orbit bank; unconstrained orthogonal rotations or the simpler circulation-ray class are different.
