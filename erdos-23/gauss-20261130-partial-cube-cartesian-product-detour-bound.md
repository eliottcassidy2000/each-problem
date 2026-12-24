# Erdős 23 — Cartesian product closure for the partial-cube detour certificate

Source [Nov 30 Erdős 23 synthesis, NETWORK](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/NETWORK.md). Its partial-cube argument proves the stronger detour bound Gamma<=N² for rectangular grid crossing graphs. We extend it to Cartesian products of arbitrary trees and even cycles, and more general certificate-bearing partial cubes. Erdős 23 is still open.

For a connected partial cube B of N vertices, diameter D>=1, and e edges, call the numerical condition
 K(B): e(D+1)²/D <= N².
A maximum cut in a triangle-free graph with crossing graph B and defect edges M gives sum_(uv in M) d_B(u,v)<=e by summing its isometric Hamming coordinate cut inequalities. Triangle-freeness and connectedness imply each defect distance is even and at least 4. Since (x+1)²/x increases for x>=1,
 Gamma=sum_M (d_B+1)² <= e(D+1)²/D.
Thus K implies Gamma<=N² and beta<=N²/25. For D<=3 there are no defects.

**Product lemma.** Suppose B_1,B_2 obey K, have positive diameters d_1,d_2 and d_1+d_2>=4. Then their Cartesian product obeys K. Indeed N_i>=d_i+1, product diameter s=d_1+d_2, number of edges e=e_1 N_2+e_2 N_1. Thus
 e/(N_1 N_2)^2 <= d_1/[(d_1+1)^2 N_2]+d_2/[(d_2+1)^2 N_1]
 <= (2p+s)/(p+s+1)^2,
 where p=d_1d_2. This is at most s/(s+1)^2 iff p[sp-2(s+1)]>=0, by elementary cross multiplication. Since p>=s-1 and s>=4, the inequality is strict. This proves the lemma. Cartesian products of partial cubes are partial cubes by concatenating their binary coordinates, so the argument is an actual cut-distance certificate.

**Theorem.** For every finite Cartesian product of nontrivial trees and even cycles, any optimal cut of any triangle-free graph with that crossing graph satisfies Gamma<=N². For a tree (N,D,e), e=N-1 and N>=D+1. Since (N-1)/N² decreases for N>=2, K follows by comparison with N=D+1 (a path). For an even cycle C_(2l), D=l, e=N=2l; K is (l+1)^2<=2l², true for l>=3. Treat a C4 factor as two K2 factors.

All resulting factors are certificate-bearing. If total diameter <=3 there are no defects. Otherwise choose a minimal group of factors totaling at least four diameter. If some pair has sum>=4, start with that pair and use the product lemma; if an individual factor has diameter>=4, simply start there. In the remaining case every factor has diameter <=2 (a diameter-three factor plus another would qualify), and there is at most one diameter-two factor. The initial group is either four K2 factors, or two K2 factors and one diameter-two factor. In the first case N=16,e=32,D=4 and K holds strictly. In the second case let n>=3 be the vertex count of the diameter-two factor. The product has 4n vertices, e/(4n)=1+e_0/n <=1+2n/9 by K of the factor. Its ratio e(D+1)^2/(D N²) is <=25(1+2n/9)/(16n)<=125/144<1. Those cases create a certificate-bearing group of diameter four. Now add every remaining factor sequentially using the product lemma. A singleton factor can be ignored. This proves the assertion, and it also works for arbitrary nontrivial partial-cube factors individually satisfying K.

The result only controls graphs for which an optimal crossing graph has the specified product structure. It does not show an arbitrary triangle-free graph admits such a cut. It extends the grid subclass to branching trees, tori, and mixed products, without assuming graph density or the conditional finite flag-algebra certificate.

## Archive bridges
[S331 directed switch surfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/SQUARE_SWITCH_SURFACES.md) retains the actual cut coordinates.
[S166 Cartesian flip graphs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S166.md) distinguishes an exact product from a mere shared invariant.
[S329 coset holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/HN_COSET_HOLONOMY.md) records the exact place where a quotient ceases to be a product, a critical restriction on this certificate.
The peer's [clean-cut swap](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351) supplies a comparable blockwise isolation problem. Our product estimate is exact where crossing coordinates concatenate; it says nothing about twists that destroy that property.
