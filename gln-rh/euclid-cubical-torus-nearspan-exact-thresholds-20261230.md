# Exact nearSpan phase diagram for a cubical torus

Read the pinned source [ApproximateSpans.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/ApproximateSpans.lean) in full. It defines nearSpan over a field K by spanning integer vectors which are sup-norm close to the real span of a finite integer bank. Its actual transfer lemmas include nearSpan_map, reindex, tensor, and transitivity. The following is an exact, all-characteristic prototype of the bank's rank jumps. It is not a claim that the full GLn crossing bank is such a torus.

## Setup

Let X be the discrete d-torus, d>=2, product of cyclic groups of lengths m_i>=4. Let N=product m_i. Name each of the dN oriented edges (x,i): x→x+e_i, including the wrap edges. The integer gradient bank is all columns of the oriented coboundary matrix D:C^0→C^1, so the real span W is the gradient space. Let S_e(K) be the source's nearSpan for this bank, coordinate norm sup, nonnegative tolerance e.

Define Z_i to be the integral cochain equal to 1 on every wrap edge in positive direction i and 0 elsewhere. Every elementary oriented square sums to 0 on Z_i. The named period P_j(Z_i) on the j-th coordinate circle is the Kronecker delta.

**Theorem.**
For 0<=e<1/4,
S_e(K) = im D_K + span_K {Z_i : m_i e>=1}.
This is an internal direct sum modulo im D_K, valid over every field, including characteristics dividing one or more m_i. Its dimension is N−1+# {i:m_i e>=1}.
For e>=1/4 the nearSpan is the entire K^{dN}. In dimension one the analogous transition is precisely 1/m.

## Proof

If an integer cochain Z differs from a real gradient by at most e<1/4 on each edge, then the signed integer sum around any square has absolute value <=4e<1. Hence it is zero. This uses the literal four named edges, not merely the number of cycles or a field-specific rank.

Closed integral cochains have the decomposition Z=Df+sum P_i Z_i for an integer potential f and integer periods P_i. For completeness, lift the cochain periodically to Z^d. On that grid, every path between two sites has the same signed sum: interchange adjacent steps in different coordinate directions using square closure, and cancel backtracks. Thus integrate from the origin to obtain an integer potential. Its increment under translation by m_i e_i equals the common period P_i, independent of base site, since squares relate parallel circles. Subtracting the seam cochains removes those increments and the integrated potential descends to the finite torus.

The exact sup-distance from a closed cochain to W is max_i |P_i|/m_i. The lower bound follows by summing the residual along each coordinate circle. The upper bound follows by replacing each seam cochain by the constant cochain P_i/m_i on all edges in direction i: this has the same periods and is closed, so their difference is an exact real gradient by the same lifting argument. The difference from that gradient equals the constant cochain.

Consequently every integer generator of nearSpan with e<1/4 has P_i=0 whenever m_i e<1; conversely every included Z_i lies at distance 1/m_i. This proves the asserted equality over every K by reducing the integral decomposition, not by extending a characteristic-zero calculation. The period maps give an integral left inverse for the seam classes; the connected gradient rank N−1 is field-independent.

At e>=1/4, each unit edge coordinate lies within 1/4 of a real gradient. For its oriented edge u→v, remove that undirected edge and let f(x)=min(3,dist(u,x))/4, where dist is graph distance in the remaining graph. The alternate shortest u→v path has length exactly 3 (use another coordinate square, and no triangles since all m_i>=4). Then f(v)−f(u)=3/4; along every other edge the gradient magnitude is <=1/4 by graph-distance Lipschitzness. Thus the unit edge cochain differs from Df by at most 1/4. Since unit vectors span in all characteristics, this proves the last transition.

## Implications and checks

The integer cocycle span and true nearSpan can differ by a single winding coordinate even though every face margin vanishes. For m=(5,8), e=1/8 gives rank 40 rather than 39 on the 80 edges: only the 8-cycle period opens. At 1/5 the rank is 41, then at 1/4 the rank is 80. This is an exact 1/8 wedge with a named period; it is a numerical/structural echo of the Collatz first-crossing wedge, not an equivalence. At m=(4,4) both winding modes first become available at the same tolerance as local face-defect modes, and the rank jumps directly from 15 to 32. In a cubic 3-torus with sides 4,5,8, the first thresholds are 1/8, 1/5, 1/4; ranks 159,160,161,480. The seams remain independent if, e.g., K=F_2 or F_5: constant-field representatives P_i/m_i may not exist in K, but the integer seam representatives do.

The proof identifies a *two-level finite-width register*. Below 1/4 every square obstruction costs at least a quarter, so keep the d independent literal periods (not an arbitrary subset of m^b separator tuples). This specializes Cauchy's [universal subset-interface tariff](https://github.com/eliottcassidy2000/each-problem/commit/2b719eea88c11dfed061fa6f05deefe2b0653c31) only for additive closed cochains on this topology; arbitrary named fillings can still require the full subset interface. It also sharpens the generic [short integer relation test](https://github.com/eliottcassidy2000/each-problem/commit/5aece3af223c8f75855da7f186695441c235ce95) to an exact phase diagram, including actual positive-characteristic lifts.

Archive connections: [signed graph cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [integral norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff). Unlike cycle counts, the seam cochains are named generators.
