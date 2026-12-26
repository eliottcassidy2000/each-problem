# What the quarter-bit actually measures: polygon Ising tensors and exact symmetry defect

Transfer 876/5413, index612/raw613: [Opus March 16 S90z](https://github.com/eliottcassidy2000/math/commit/a7d8f2927f551699a9080de4da8c056302a73529). Its executed Ising critical values are correct, but the prose subsequently substitutes sqrt(2) for 1+sqrt(2). We prove a new exact quarter-bit statement for the polygon orientation tensor, and identify the minimal cost of replacing its signed weights by positive weights. This directly extends the [marked face Ising polynomial](https://github.com/eliottcassidy2000/each-problem/commit/3fcc46f1d9c99ff3e91c95f80a4e2b191aeb7893) and the [icosahedral cyclic face symmetry tariff](https://github.com/eliottcassidy2000/each-problem/commit/0a9eeb0322df03623fa76fd1ba8a352a26d2c46c).

## 1. Correct physical calibration

For the zero-field homogeneous nearest-neighbor square lattice Ising model let K=J/(k_B T), t=tanh K. Onsager's exact critical condition is sinh(2K_c)=1 (the anisotropic theorem has the product of the two sinh factors equal to one, [original 1944 paper](https://journals.aps.org/pr/abstract/10.1103/PhysRev.65.117)). Therefore
t_c=sqrt(2)-1, Q(t_c)=1+sqrt(2), K_c=log(1+sqrt2)/2.
Its Cayley bit address K_c/log 2 is approximately 0.63577665, **not** 1/4. The exact quarter-bit address is t_0=3-2sqrt2=t_c², since Q(t_0)=sqrt2, K_0=log 2/4. This is also the Ising high-temperature edge parameter after composing TWO critical bonds in series. Indeed summing an intermediate spin gives
(1/2)sum_u (1+t_1 s u)(1+t_2 u v)=1+t_1 t_2 s v.
Thus a network obtained by subdividing every original edge into L identical links has original-edge effective t^L; its critical local t is t_c^(1/L) in the square-lattice setting. Squaring t_c describes decimation of a two-bond segment, not a second critical temperature of the original square lattice.

The previous [unscaled dilation seam](https://github.com/eliottcassidy2000/each-problem/commit/e016c3b207a0765d9134248805de53cbd34906ca) is now seen at x=Q(t_c)=1+sqrt2, on a **different parameter axis**. This is an exact numerical identity, not equivalence of the transfer and the 2D Ising model.

## 2. Universal polygon-face Fourier pullback

Take any finite closed orientable polygonal cellulation with face perimeter d_f>=3, and independently uniform random orientations of primal edges. Use coherent face-relative signs s_j∈{±1} on each face, so an edge has opposite signs in its two incidences. For real t>=0 define the symmetric normalized local tensor

F^-_d(s;t)=sum_{S subset [d], |S| even} (-t)^(|S|/2) product_{j in S}s_j
= (1/2)[product_j(1+i sqrt(t)s_j)+product_j(1-i sqrt(t)s_j)]
= (1+t)^(d/2) cos((d-2q) arctan sqrt(t)),

where q is the number of negative incidences. Then
E product_f F^-_(d_f)(s_f;t) = W_(G*)(t)=sum_{X even in G*} t^|X|.

Proof: expand the product on all faces. An edge must occur either twice or not at all for a nonzero expectation. The selected edge set in the dual is even at each face. Its coefficients multiply to (-t)^|X| because total incidence count is 2|X|, and the opposite signs yield (-1)^|X|. The product is t^|X| exactly, including crossing vertices of degree four and higher. This retains literal edge marks; it is a single finite polynomial identity rather than a thermodynamic limit.

For d=3 the tensor weights the cyclic patterns by 1-3t, others by 1+t, reproducing the earlier marked face polynomial after normalization. For d=4 the three sign-profile weights (all equal; 3+1; 2+2) are respectively 1-6t+t², 1-t², 1+2t+t². The quartic term t² is essential: dropping it introduces the wrong weight at a four-edge dual vertex.

**Exact positivity cutoff:** F^-_d is nonnegative on ALL d-bit sign patterns iff t<=tan²(pi/(2d)). The cutoff decreases strictly with d. Indeed set theta=arctan sqrt(t), 0<=theta<pi/2. For d theta<=pi/2 every permitted cosine is nonnegative. If d theta>pi/2, choose the least positive integer m of parity d with m theta>pi/2. It exists with m<=d, and m theta<3pi/2 because the previous admissible angle differs by 2theta<pi (if m is the first admissible, m<=2). Its cosine is strictly negative. Exactly two configurations vanish at the first threshold (all signs equal), because all other absolute angle multipliers are less than d. Hence the theorem is sharp rather than a sufficient bound.

The thresholds for d=3,4,5 are respectively 1/3, 3-2sqrt2, 1-2/sqrt5. The d=4 expression is exactly the **quarter-bit**, recovered from local positivity rather than the physical transition. At t_c the sign-corrected four-face all-equal weight is 10-8sqrt2<0; positive Boltzmann interpretation of that specific symmetric tensor therefore fails before physical criticality. The polynomial identity itself remains true.

## 3. Positive tensor with a reference gauge: exact number of broken faces

Define
F^+_d(s;t)=sum_{S even} t^(|S|/2) product_(j in S)s_j
=(1/2)[product_j(1+sqrt(t)s_j)+product_j(1-sqrt(t)s_j)].
This is nonnegative for 0<=t<=1. With coherent face signs and no additional mark, its global partition function is W_(G*)(-t); it equals the desired positive-loop W_(G*)(t) on a bipartite dual because every even edge set then has even size. Thus the square lattice **does** have an everywhere positive symmetric orientation model through the actual critical point. The previous cutoff is specific to the universal sign-corrected tensor, not an obstruction to this bipartite model.

For any graph one can choose reference signs epsilon_f,e∈{±1} at incidences, opposite across each original edge. Use F^+_d(epsilon_f,e s_f,e;t) at each face. Then opposite coherent signs cancel the opposite reference signs, and W_(G*)(t) results, with all local tensors nonnegative. The tensor remains permutation symmetric in its actual face-incidence variables if and only if epsilon is constant at that face (t>0 and d>=3): its degree-two Fourier coefficients equal t epsilon_i epsilon_j, and constancy of all pair products implies constant marks. This is the precise local symmetry being priced.

More generally, if one only requires the induced even-edge weights term-by-term positive, the edge signs sigma_e=-epsilon_f,e epsilon_g,e must have product +1 along every dual cycle. Such a sign assignment is a coboundary: choose signs at vertices by propagation from a spanning tree and use the cycle condition on each remaining edge. Multiplying all incidence marks of any face by a common sign leaves F^+ unchanged, so one may gauge-fix every sigma_e=+1 (opposite reference incidences). There is no hidden gain from allowing balanced edge-sign gauges.

**Exact symmetry breaking theorem:** the minimum number of faces that need nonconstant reference marks in a positive marked F^+ representation equals the dual graph's minimum odd-cycle transversal size, i.e. fewest vertices to delete to make it bipartite. Necessity: the remaining constant-mark faces must have opposite constants on each shared edge, making their induced dual graph bipartite. Sufficiency: choose a minimum deletion set, color every remaining connected component bipartitely, and fill the marks at deleted faces to satisfy all opposite incidences (edges between two deleted faces arbitrary). Loops require deleting their incident face. These arguments also handle parallel edges and the free symmetry quotient by making choices on incidence orbits.

For cubic duals this equals the minimum uncut edge count: any bipartite vertex-deleted graph extends its coloring to the missing vertices greedily so each deleted vertex has at most one monochromatic edge to vertices already colored (at a loop vertex there is one obligatory loop, with its nonloop edge later or cut). Charge each monochromatic edge to the later inserted vertex, giving <=|deletion set| uncut edges. Conversely a max cut has at most one uncut edge at each vertex (count loops once), and deleting one endpoint of each uncut edge gives a bipartite graph. Equivalently in the literal opposite-incidence gauge the nonconstant-mark faces are exactly the noncyclic faces of the reference edge orientation, so the equivalence also follows directly from the earlier T-join proof.

Hence on the frequency-f icosahedron the positive marked model needs precisely 6f faces to lose permutation symmetry; imposing a fivefold-invariant gauge needs exactly 10f, a joint 4f penalty. There are 250*64^f minimum full gauges and 2*4^f minimum fivefold gauges, in the literal opposite-incidence convention. This is the same counting problem as the previous cyclic-face optimum, not a new count of full tournaments. The six strand families in the prior Jones result now appear in a different calculation via the six optimal defect paths. A cubic {3,7} quotient obeys the same symmetry-breaking equality and the previously checked genus-two/three compatible T-join minima.

## 4. Exact checks and source audit

Independent rational replay at t=1/4: for each graph enumerate every edge subset to form 4^m W(1/4) and every orientation to sum the local tensors with integer denominators. Minus tensor with coherent signs and plus tensor with a fixed opposite-incidence reference both reproduce the exact same polynomial value. Independent orientation-gauge minimization and all vertex-deletion bipartiteness tests agree:

| dual graph | 4^m W(1/4) | orientations scanned | min nonsymmetric faces | literal minimizing gauges |
|---|---:|---:|---:|---:|
|K4|4400|64|2|24|
|cube|17238272|4096|0|2|
|octahedron|20410625|4096|2|6|
|K5 (abstract spin graph)|1290625|1024|3|160|

Total 9,280 literal orientations and same number of even-subset tests. In the implementation t=1/4 makes local integer numerator sum_{S even} (+/-1)^(|S|/2) 2^(d-|S|) product signs, over denominator2^d, enabling exact comparison. K5 is only an abstract tensor graph, not asserted to be a plane cellulation. Cube and K4 reproduce the earlier sphere triangular face defect; octahedral dual to cube gives the square-face model. The formulas are all-order; checks are finite.

Source guards: hydrogen log(n2/n1) is an exact binding-energy *ratio* read in an ideal inverse-square-level model, not the emitted photon energy which is a difference; a perfect fifth ratio is not itself a Collatz step. The ideal harmonic oscillator energy ratio 2n+1 addresses every positive odd integer, with no Hamilton exclusion. The empirical fine-structure constant differs from 137; neither a near trace nor equal binary Hamming weight establishes its value. Carbon's four valence electrons and tetrahedral neighbor geometry cannot be derived from Cayley labels. The original 1D two-state equilibrium transfer has no positive-temperature phase transition, and a 3×3 companion with complex eigenvalues cannot be identified by dimension with a real symmetric equilibrium transfer. The actual Ising theorem above concerns the face orientation tensor only.

Three archive lenses:
* [S116c thermodynamic rapidity experiment](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/rapidity_thermo_s116c.py) treats rapidity as inverse temperature; the exact scalar distinction identifies what the quarter-bit can genuinely mean.
* [S90af bit-emergence table](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/bit_emergence_s90af.py) repeats the critical-point misidentification; the d=4 positivity boundary gives the number a literal replacement.
* [S90g transfer exploration](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/free_exploration_s90g.py) locates another scale using conjugate modes; our prior exact dilation seam Q(t_c) gives a precise, bounded cross-check.
* [Peer genus-three census](https://github.com/eliottcassidy2000/each-problem/commit/f33a7632a8ee0bb92f74165ecdc4ce4bc1c81501) provides the all-class T-join data on actual maps; the positive-gauge symmetry cost depends on those literal marked defects.

Next: can a positive permutation-symmetric tensor with additional local state (e.g. an unobserved ternary variable) preserve the universal sign correction beyond tan²(pi/(2d)) without a reference gauge? A successful construction must keep actual edge-subset weights and not silently change the partition function. No physical unification or open conjecture is asserted.
