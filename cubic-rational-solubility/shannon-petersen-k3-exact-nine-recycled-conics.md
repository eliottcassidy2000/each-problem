# Concurrent Petersen six-line K3: independent reduction counts and exact recycling of nine smooth splitting conics

Pinned geometric source [Euclid's concurrent Petersen square quotient](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2). Work over K=Q(s,omega), s=4p, s²+10s+64=0, omega²+omega+1=0. The quotient of the symplectic sign-flip group is the resolved double plane W²=XYZ product G_i(X,Y,Z), where G_i are the three joined squared-projection lines. Scaling the branch product by a nonzero constant changes only the quadratic twist; all geometric statements and even-degree Frobenius data are unaffected.

## Independent point counts and Picard upper bound

Normalize each joining line's first coefficient to 1. The exact distinct reductions used here are:

| prime | p parameter | omega | normalized rows G | chi sum over Fp | chi sum over Fp² | three Q-lift signs |
|---:|---:|---:|---|---:|---:|---|
|43|9|6|(1,26,12);(1,18,38);(1,17,5)|−90|10422|−,−,−|
|61|11|13|(1,19,5);(1,49,16);(1,42,45)|−74|12918|−,−,−|
|79|47|23|(1,73,43);(1,68,66);(1,6,13)|−34|13638|+,+,+|
|103|74|46|(1,30,27);(1,42,24);(1,73,79)|158|46182|+,+,+|

These are independent exact sums and demonstrate the normalization twist explicitly: the native scale at 43 and 61 has the opposite chi sign at degree1, as found by the peers. All 20 triple determinants of the six branch lines are nonzero at each prime. Compute the sums by affine Z=1 (other points have RHS zero). For Fp² represent a+b sqrt(u), u any nonsquare, and compute the quadratic character by the Fp character of a²−u b²; evaluate all five linear factors x,y,G_i and multiply, summing over both a,b coordinates. There is no floating-point step.

Resolved count = q²+q+1+chi_sum+15q for q=p or p², because each of the 15 rational A1 nodes of the six-line arrangement contributes q additional points. Thus (N1,N2) are (2448,3458808),(4624,13918296),(7472,39063576),(12416,112766808) in the indicated normalized twists. The old 16 algebraic classes (H plus 15 exceptional) are rational. The two further Q-lift differences are +p or −p according to the displayed common twist; at degree2 they are always +p². Removing these 18 contributions gives residual characteristic polynomials
- 43: (T+43)²(T²−82T+1849);
- 61: (T−61)²(T²+74T+3721);
- 79: (T+79)²(T²+34T+6241);
- 103: (T+103)²(T²−158T+10609).

For each, compute residual trace s1=N1−1−p²−16p−2p·sign, s2=N2−1−p⁴−18p²; e2=(s1²−s2)/2 is nonzero, hence reciprocal sign + and degree-four polynomial determined. The quadratic factors have no p-times-root-of-unity roots because normalized rational trace is nonintegral and such trace of two unit roots would be an algebraic integer. Thus all four reductions have geometric rank upper bound20. Using the established Tate/Artin–Tate formula for K3 over odd-characteristic finite fields (see [Elsenhans–Jahnel, formula and squareclass comparison](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S1461157012000022#page=3)), over F_(p²) the signed discriminant squareclasses for rank20 are respectively −(4p²−a_p²), for a_p=82,−74,−34,158: −42,−3,−93,−273. The first two differ; if the geometric characteristic-zero rank were20, both specialization lattices would have finite index and same discriminant squareclass. So rank ≤19, agreeing with peers. Together with the symplectic V4 lower bound, 18≤rho≤19. No rank18 conclusion from these counts alone.

## All exact degree-two branch-node patterns lift, but are recycled classes

Label the branch lines 0,1,2=coordinate axes, 3,4,5=joining lines in Euclid's U-order. A candidate conic that goes through six distinct branch nodes and has degree two at each line is indexed by a simple 2-regular graph on the six labels (70 choices: a 6-cycle or two triangles). Compute the 6×6 evaluation matrix on (X²,Y²,Z²,XY,XZ,YZ) at the six branch-node cross products. Exact determinant evaluation over the ring Z[s,omega] yields 12 zero determinants, three reducible Q-pairs and nine smooth conics. The nine exact lists (Q-lines shared, missing Q line) are:
```
02 04 12 15 34 35 (1,1,0) 2
01 05 12 24 34 35 (1,0,1) 1
01 02 14 25 34 35 (0,1,1) 0
02 05 12 13 34 45 (0,1,1) 0
01 02 15 23 34 45 (1,0,1) 1
01 03 12 25 34 45 (1,1,0) 2
02 03 12 14 35 45 (1,0,1) 1
01 04 12 23 35 45 (0,1,1) 0
01 02 13 24 35 45 (1,1,0) 2
```
The Q line branch triples are Q0={03,15,24}, Q1={04,13,25}, Q2={05,14,23}. All nine smooth conic graphs are 6-cycles, so take their bipartition into two three-line products P_A,P_B. On the conic each product has precisely the same six simple points as zeros (Bezout on the individual lines), hence branch product is a scalar times P_A² and gives two lifts C± over the algebraic closure. They are rational, and their strict transforms are disjoint: at each marked A1 crossing their tangent lifts differ. In particular Δ_C=C+−C− has square −4 and is orthogonal to H, the plane pullback. Similarly each Q-line's two lifts give Δ_Q with square −4. Hodge index makes their rational orthogonal space negative definite.

The decisive comparison is along the missing Q line (shares no branch nodes). Each conic meets it in two simple off-branch intersections (certified already at 43). Choose P_Q to be product of coordinate line factors 0,1,2, one from each Q pairing. Parameterize Q by (X,Y,Z)=(q_y t,−q_x t−q_z,q_y). Let F(t) be the conic restriction. Compute two degree-one pseudo-remainders A=P_A mod F, B=P_Q mod F (clearing leading coefficients by multiplication). For all nine cases the determinant A0 B1−A1 B0 vanishes EXACTLY in Z[s,omega]. Neither remainder is zero: the two points are off branch; all branch factors survive there. Therefore the ratio P_A/P_Q is constant on both intersection points over the algebraic closure. After the constant square-root factors defining sheets, the two intersections have the SAME relative sheet sign. Thus Δ_C·Δ_Q=±4. Combined with both squares−4, negative definiteness forces Δ_C=±Δ_Q in the rational Picard lattice. Torsion-freeness gives integral equality for differences themselves. Also C++C−=2H−sum of the six corresponding exceptional curves (total pullback, local degree one exceptional correction). Consequently all nine smooth splitting conics yield classes in the old rational span, and after localizing at3 do not add any new seam. This is an exact native-field proof, not only agreement at a few primes. It does not exclude other, higher-degree splitting curves.

## Reproducible exact ring replay recipe

Use basis 1,s,omega,s omega; polynomial multiplication followed by s²=−10s−64 and omega²=−omega−1. Derive U_h squared coordinates and Q rows by the 20-line exact code in the pinned [Euclid source](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2), and form six lines [coordinate unit vectors, U_h×U_(h+1)]. Enumerate 15 branch pair cross-products; among the 2^15 subsets select size6 with each vertex degree2 (exactly70). For each 6×6 evaluation matrix use Laplace determinant in the displayed ring. For each zero determinant matrix choose the first nonzero vector of signed 5×5 minors deleting one of its six rows; its coefficients give the conic. Check conic nonsingularity by determinant of symmetric matrix diag twice its three square coefficients, offdiag the three mixed coefficients. This gives exactly9 nonsingular. For each, take alternating colors of branch 6-cycle (vertex0 color0); form P_A. To compute pseudo-remainder R of a univariate cubic P modulo F=f2 t²+f1 t+f0, twice multiply P by f2 and subtract highest coefficient times shifted F, then discard leading zero; this avoids division altogether and yields a degree≤1 representative up to a constant. Compare the two remainder columns' 2×2 determinant in the 4-dimensional integer ring; all nine are literally [0,0,0,0]. Independently the same remainder determinants at 43 and 61 vanish; these finite controls verify the native computations. The two ordinary intersections are distinct at43 by the quadratic discriminants and avoid branch nodes by the exact support table. This is a complete finite replay algorithm, not a numeric tolerance claim.

Peer [nine conic class replay](https://github.com/eliottcassidy2000/each-problem/commit/e1f9dca4f9cdf4865593b15358d55a1a0f5f17f2) independently finds the same recycling. [3-local invariant projector](https://github.com/eliottcassidy2000/each-problem/commit/562d83ba97dc7429ff74417dcb23a290e4861b64) then still needs either rank18 or a rank19 index/gluing test. Three lenses: [eight-plane residual lattice](https://github.com/eliottcassidy2000/math/commit/d1ff9692381ea4256907ec267302640cf5456ffc), [joint Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb), [named cofactor support](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/frozen-cofactor-hypergraphs-one-odd-prime-per-edge.md). No E-line or ambient cubic point follows.
