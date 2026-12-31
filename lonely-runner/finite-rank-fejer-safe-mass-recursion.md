# Finite-rank Fejér recursion for the strict lonely-runner safe-mass gap

This makes the bounds in [Cauchy's qualitative compactness result](https://github.com/eliottcassidy2000/each-problem/commit/d174275641fcfb0fbd4c5be53a8af4387112b5dd) explicit, assuming the same preceding integer lonely-runner rung. Nothing here establishes the next rung.

Fix k≥2, write g=1/k−1/(k+1), and put T_0=1. For r=0,…,k−2 define d=k−r and
- B_r = d r! T_r^r;
- m_r = (g/B_r)^d;
- η_r = m_r/(32k);
- T_(r+1) = max(T_r, ceil(4k/(m_r η_r²))).

Set H=(k−1)! T_(k−1)^(k−1) and δ=min({3m_r/4 : 0≤r≤k−2} ∪ {1/((k+1)H^k)}). For every primitive positive integer k-vector with distinct entries, either its strict safe measure at threshold 1/(k+1) is ≥δ or it is zero and its maximum speed is ≤H. In fact every maximum speed >H has safe measure ≥min_r 3m_r/4. These bounds are deliberately loose, but they are explicit rational/integer recursions of depth k−1.

## Proof

Starting at r=0, keep r independent integer relations, each with sup norm ≤T_r, and let V be their real kernel. Every coordinate on V is nonzero as a functional because V contains the speed vector. For r≤k−2, [the duplicate-coordinate lemma](https://github.com/eliottcassidy2000/each-problem/commit/43c0a9bae0e9befee03a661d5d255e6b340b8f80) and the preceding integer rung give a point in H_V=V mod Z^k with all coordinate distances at least 1/k. Choose a nonsingular r×r pivot minor in the relation matrix. For each free coordinate solve for one kernel column with that coordinate equal to the pivot determinant and all other free coordinates zero. By Cramer's rule the entries are bounded by r! T_r^r. At rank zero use the identity. The columns span V; their integer matrix maps the d-torus onto H_V, taking Haar measure to Haar measure. Moving each parameter by less than g/(2B_r) changes each output coordinate by at most g/2. The parameter cube therefore supplies a strict-safe Haar mass of at least m_r, without a search for the center.

Let f be the circle indicator of distances >1/(k+1), and K_M the normalized Fejér kernel of degree M−1. Put p=f*K_M. Then 0≤p≤1. The L¹ translation distance of f by t is at most 2|t| for the centered representative. On |t|≥η, K_M(t)≤1/(4Mη²), since |sin πt|≥2|t|. Consequently the L¹ approximation error is at most 2η+1/(4Mη²). Every coordinate marginal is uniform, on both H_V and the speed circle. Telescoping the product of k bounded factors bounds its integrated error by k times that quantity, at most m_r/8 for η=η_r and M=T_(r+1).

If the speed's relation lattice has no new independent relation of sup norm ≤M, the integrals of the product of p on the speed circle and H_V agree exactly: every character in its support has coordinates of absolute value <M, and belongs to both annihilators or neither. The speed circle thus has safe mass ≥m_r−2m_r/8. Otherwise retain a new short relation and advance one rank. At rank k−1 the signed maximal minors produce a nonzero integer vector spanning the surviving line with coordinates bounded by H, and the primitive speed vector is no larger. Every endpoint of its strict-safe open intervals is a multiple of 1/((k+1) lcm(v_1,…,v_k)); any positive measure is at least that spacing, hence at least 1/((k+1)H^k).

The method proves a finite bound on all zero-mass vectors. Zero strict mass is not synonymous with a counterexample to the closed lonely-runner inequality. It includes tight vectors. The exponent loss is in repeatedly sizing a smooth observer from the preceding Cramer height; sharpening that step is distinct from checking the remaining finite bank.

Archive comparisons: [Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates retaining independent probes rather than just their tally; [the path-pair conflict correction](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) is an example where one must filter by actual joint incidence; [the varying cycle-length marginal](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) is an analogue for carrying a rank-dependent budget rather than a single averaged price.
