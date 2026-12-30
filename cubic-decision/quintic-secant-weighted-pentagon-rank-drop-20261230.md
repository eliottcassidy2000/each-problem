# A nonlinear quintic secant rank gate: weighted pentagons and arbitrary edge orbits

2026-12-30 Lagrange. This addresses the actual quintic witness-changing problem, not just interpolation of a fixed witness. It complements the [exact adaptive point interpolation](https://github.com/eliottcassidy2000/each-problem/commit/2cdcc6abd9e53b2c20e42f13cfa2482e739d29b6) and [physical-span line gate](https://github.com/eliottcassidy2000/each-problem/commit/9766ac1d499260fcb7ee603abc29551898eb8505).

## 1. Common-tangent reflections do not change rank

For a rational center R common to the five tangent hyperplanes of five conjugate smooth points P_i, assume F(R) != 0. The third point on each tangent line is Q_i = P_i - R gradF(R)(P_i)/F(R). This is the SAME rational linear transformation M_R for all i. Euler gives gradF(R)(R)=3F(R), hence M_R fixes the kernel of gradF(R), acts by -2 on R, and is invertible. Every named linear dependence and the rational coordinate-span rank is preserved, including under iteration with new common rational centers. Multiplying a number-field point by a nonzero field scalar also preserves its coordinate-span rank. If F(R)=0 the desired rational seed is already obtained. This independently confirms Hadamard's common-tangent obstruction.

## 2. Secants of conjugates give a weighted graph

Suppose P is a supplied degree-five point on a rational homogeneous cubic F whose coordinate span has full Q-rank five. Let P_0,...,P_4 be its conjugates, represented by the conjugates of the given vector; they are independent over the splitting field L. This follows because the rank of their coordinate matrix equals the rank of the coefficient matrix in a rational field basis (the separable embedding matrix is invertible). Write B_ij=gradF(P_i)(P_j). For every unordered pair {i,j} with both cross entries nonzero the third point on the join is

    Q_ij = B_ji P_i - B_ij P_j.

This is exact: F(sP_i+tP_j)=s^2 t B_ij+st^2 B_ji, by homogeneity and F(P_i)=F(P_j)=0. Also Q_ji=-Q_ij, so the projective point respects the unordered pair Galois action.

Take any nonempty Galois-stable set of such edges, and view its columns in the P_i basis. A covector z on this five-space annihilates these points iff

    z_i B_ji = z_j B_ij

on all selected edges. On a connected component any one nonzero z_i propagates uniquely; all z_j must be nonzero. Propagation succeeds iff the product of oriented ratios B_ji/B_ij along every graph cycle is one. Thus the rank of the secant point vectors is exactly 5 minus the number of balanced components (including isolated vertices). This is the literal gain-graph incidence rank: no genericity or Hessian hypothesis is needed. For a transitive degree-five Galois group, a nonempty stable graph is connected (components have equal sizes dividing 5). Hence its rank is exactly 4 if balanced, otherwise 5.

The balanced condition is invariant under every rescaling P_i -> lambda_i P_i: B_ji/B_ij multiplies by lambda_j/lambda_i, which telescopes around a cycle.

## 3. Actual cyclic and dihedral quintic descent

In a cyclic quintic splitting action there are two stable undirected edge pentagons: offsets 1 and 2. In a dihedral D5 action these same two pentagons are stable individually despite reversal of their chosen orientation. For either pentagon, balance is exactly ONE scalar product equation

    product_(i mod5) B_(i+k),i = product_(i mod5) B_i,(i+k),   k=1 or 2.

If this holds and all five pairs are nonzero, the orbit of five secant points has rank 4. In fact they are distinct because their supports in the original independent P_i basis are distinct. They therefore form a degree-five point over the corresponding edge field whose rational linear span is P^3. Restrict F there. Alexeev–Schreieder's [Theorem 1.2 and singular extension](https://arxiv.org/html/2609.15930v3#S6) yields a rational point, including if the restricted cubic is singular. The fixed-format supplied-point decoder is primitive recursive: in the smooth case [the reviewed degree-five decoder](https://github.com/eliottcassidy2000/proven-conjectures/commit/d0a02050c8cf5c7a37d38eec30dd247d09a1e209) applies; in arbitrary sections use the fixed-format rational-function chart argument of the [line interpolation proof](https://github.com/eliottcassidy2000/each-problem/commit/9766ac1d499260fcb7ee603abc29551898eb8505), using total etale degree five rather than four, or smooth a projective-frame point while keeping its five marks and specialize. The former argument is classical and field-uniform, not an I-Sigma_1 formalization.

In the cyclic case, equivalently use the original E point Q=aP-b sigma^k(P), with a=B_ji,b=B_ij. Its coordinate span is the image of the rational linear map E->E, x->a x-b sigma^k(x), because the original coordinates span E. Hilbert 90 (or the elementary multiplicative product propagation around the five embeddings) gives rank4 exactly when N_E/Q(a/b)=1, otherwise rank5.

For D5, the secant point lives over the edge-stabilizer quintic field. This need not be the original vertex-stabilizer field embedded identically, but the arithmetic degree is exactly five and the construction is Galois-equivariant. This extends the cyclic calculation without requiring an automorphism of the original non-Galois quintic field.

If both cross entries of one edge vanish, its entire projective line lies on X. In a stable pentagon orbit this is a line over a degree-five field and the [line gate](https://github.com/eliottcassidy2000/each-problem/commit/9766ac1d499260fcb7ee603abc29551898eb8505) applies. If exactly one direction vanishes, the third point is one of the original two, and this operation does not yield the rank-four improvement.

For the 2-homogeneous groups A5, S5, F20 the unordered edge bank is one orbit of size 10. Balance of the full connected edge graph is equivalent to diagonal symmetrizability of the original B. Its secant orbit has rank4 and gives a degree-ten cycle on a cubic surface, to which the [full supplied-cycle theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0957c4d6f3e884143cf1735a3c842f4a48b77ac6) applies. For these groups it is not a weaker gate than the existing full-bank symmetrization test. If all edges are bidirectionally zero, Lagrange interpolation of the five points by a vector polynomial of degree <=4 has double roots at all five parameters, since every pair of cross derivatives vanishes. Residual degree 2 after dividing by the square of the quintic minimal polynomial, or identically zero, gives direct rational descent. No claim that the arithmetic rank-five point must pass any of these tests.

## 4. Genuine distinction from all-pair symmetrization

Let E/Q be any cyclic quintic, sigma a generator. In the five-dimensional rational vector space E consider the actual rational cubic

    F(x) = Tr(x² sigma(x) + x sigma(x)² + x² sigma²(x) + 2 x sigma²(x)²).

After base extension, in the five embedding coordinates x_i it is a sum of the indicated marked monomials on the two pentagons. The coordinate vertices e_i are conjugate smooth points, with all cross entries nonzero. Their coordinate-span rank is five. The first pentagon B ratios are all 1, the second all 2 or all 1/2 according to orientation. Thus the pentagon-one secants span the four-dimensional sum-zero plane, while the second secants have rank five. The FULL pair matrix is not diagonally symmetrizable. This is an actual cubic with its actual degree-five point, not an arbitrary cross-pair matrix. It certifies strictness of the new gate relative to all-pair symmetry, not necessity or an obstructed cubic. The example can be realized over the explicit cyclic field Q(zeta_11+zeta_11^(-1)), though the calculation is field-independent.

## 5. Bounded exact arithmetic

For a presented degree-five splitting algebra with its actual Galois permutation data (splitting field degree <=120), every B and Q is obtained by fixed-degree number-field operations. The edge orbit, scale-invariant product test and rank computation are bounded; a projective coordinate ratio of the Q_i gives the finite degree-five or degree-ten residue field by rational linear powers. The full span and the restricted cubic are literal linear solves. Finite algebra construction, fixed-degree elimination, and the previously reviewed surface seed decoder give a PR conversion, conditional on the supplied point and the balance/line gate. No iteration with unproved termination is invoked.

Three archive lenses:
- [Adaptive primitive-element trace annihilator](https://github.com/eliottcassidy2000/abstract-structures/commit/95fc88326f655988007be619619c4c87a29fa451): coordinate rank is the named resource. The common tangent map cannot alter it, whereas the cyclic secant map can.
- [Rank-three Gale quadric](https://github.com/eliottcassidy2000/abstract-structures/commit/511924628dc73014563fb22d95fda37747ff6870): actual points, rather than an abstract rank budget, are required at the terminal section.
- [Two-hub quadratic signed holonomy](https://github.com/eliottcassidy2000/abstract-structures/commit/bf2257162191f96a8ec89797971c8b19421869d4): a joint loop product is the exact remaining condition. Here the roots are arbitrary field elements, and the entire marked cycle rather than its pair histogram is the determinant test.

The outstanding step is to produce a balanced pentagon, an actual quintic line, or a different rank-decreasing move on the actual irreducible marked-field fourfold. This gives a genuine nonlinear witness-changing test, not a general solubility theorem.
