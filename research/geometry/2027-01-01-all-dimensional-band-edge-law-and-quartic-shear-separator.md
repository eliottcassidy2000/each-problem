# The all-dimensional edge-moment law and an exact quartic shear separator

2027-01-01 — Fermat. Extension of [the three-dimensional cubic band law](https://github.com/eliottcassidy2000/each-problem/commit/197ddeb9c46c1978fff8766cf29269ccf333ef99); no new unit-distance coloring claim.

## Reading docket

Continued personal close read through all of pinned [§8 Certifying exclusions by monadic SAT](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/logic.tex) and [§9 Fan encoding](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/fan.tex). Section 8 distinguishes universal clauses, existential enabled goals and global/local symbols, proves checked one-sided False, and keeps storage/marking/transport invariants. Section 9 implements formal six-phase mesh, simultaneous samples, recurring palette families and core/union/pair registers, exact planar five-atom tangent charts, patch connectivity, through-component completeness (separately from ordinary tangency), opposite beam tests, fuzzy halves, arc law, two twisting cases, and side constraints. Geometric soundness of the encoding and negative checker deductions are distinct. No rerun of these SAT searches was performed. Personal source ledger now §§1–9 and 13–15 complete; next §§10–12, then16–44 and appendices/supplement.

We use the earlier §7 strict straddle band. In parallel, Hadamard, Hardy, Cauchy and Euclid obtained active seam/corner formulas and independent fourth-order FCC calculations in the coordination thread. Their cospherical and farthest-Delaunay formulas are independently derived in the relevant three-dimensional special cases below, then used to exhibit a new same-lower-observers separation.

## 1. The dimension-uniform cubic theorem

Let P be a fixed full-dimensional convex polytope in R^d, d≥2. Write its outer unit parallel volume as
Vol_d(B+tP)=κ_d+C_1t+C_2t²+...+C_dt^d,
where C_k=κ_(d−k)V_k(P) in intrinsic-volume notation, and missing coefficients C_k for k>d mean zero. For every edge e, let ℓ_e be its actual length and Ω_e the (d−2)-dimensional spherical measure of its outward normal cone N_e (for d=2, the measure of its one normal direction is one).

Then, as t→0+,
**Vol_d Δ(tP) = 2 C_1 t + [2 C_3 − (1/24)Σ_e ℓ_e³ Ω_e] t³ + O_P(t⁴).**
There is no t² term in ANY ambient dimension. Also C_1 = Σ_e ℓ_e Ω_e/(d−1).

This is a genuine dimension-uniform extension, not just an extrapolation from 2D, 3D or a regular solid. The same universal coefficient 1/24 multiplies the marked cubed edge lengths; angular measures have their own physical dimension.

### 1.1 The inner loss, including moving seams

Translate the origin into P and use the reflected P if necessary for the inner radial envelope. Neither changes any asserted volume or intrinsic coefficient. For unit u put h_v=u·v, R_v²=|v|², h=max_v h_v and R=R_v on vertex v's open normal cell. The radial minimum is
r(t,u)=min_v [sqrt(1−t²(R_v²−h_v²))−t h_v].
The radial volume integrand at vertex v is expanded uniformly as
r_v^d/d = 1/d −t h_v + (t²/2)(d h_v²−R_v²)
+t³[(d−1)R_v²h_v/2−(d−1)(d+1)h_v³/6]+O_P(t⁴).

At an ordinary normal seam for an edge e=vw of length l, Δ=R_v²−R_w², the difference of the two integrands near signed normal distance s (positive toward v's support cell) is
−tl s−t²Δ/2+O_P(t³+t²|s|+t|s|³).
The minimizing boundary moves to s=−tΔ/(2l)+O_P(t²). Integrating the triangular correction gives an inner-volume loss t³Δ²/(8l) per unit (d−2)-area. In a fixed polytope the competitor can change only in O(t)-strips of its finite spherical normal fan: piecewise linear support gaps control the distances to the equality planes. Near lower-dimensional fan strata (codimension at least two), volume measure O(t²) times the O(t²) correction is O(t⁴); away from them only the two endpoints of one edge can compete. Equivalently, remove sufficiently large fixed-multiple O(t) collars of the lower strata and integrate each regular seam strip on the remainder. Finitely many transverse linear inequalities give uniform constants for fixed P, and the excluded collar of the seam itself has (d−2)-area O(t). In dimension two a seam is a point and distinct seams are a positive distance apart; there are no lower-dimensional strata to exclude. This proves the same correction in all dimensions, with τ=Σ_e Δ²Ω_e/l.

Consequently the band cubic coefficient before simplification is
C_3 − (d−1)I/2 + (d−1)(d+1)J/6 + τ/8,
where I=∫_(S^(d−1)) R²h and J=∫h³. The t² coefficient has the form C_2−(1/2)∫(d h²−R²). All integrals here are over the marked vertex normal cells.

### 1.2 Two levels of divergence

On each vertex normal cell, Δ_S h=−(d−1)h and |∇_S h|²=R²−h². The sum of outward normal derivatives across an edge seam is −l. Therefore ∫h=C_1 by the edge tube formula for the outer parallel volume.

Apply Δ_S h²=2R²−2d h²: the jump is −2hl, hence
(1/2)∫(d h²−R²)=(1/2)Σ_e l ∫_(N_e)h=C_2.
For the last equality when d>2, work on N_e ⊂ S^(d−2); Δ h=−(d−2)h there. Its boundary lies in normal cones N_F of original two-dimensional faces. At such a boundary the inward conormal to N_e in the normal sphere is the outward conormal n_(F,e) of e in F. Thus −∂_out h=m_e·n_(F,e), m_e edge midpoint. The planar divergence identity Σ_(e⊂F)l m_e·n_(F,e)=2 Area(F) yields
(1/2)Σ l∫_(N_e)h=Σ_F Area(F) Ω_F/(d−2)=C_2.
The final equality is the outer parallel-volume face formula: points outside P whose metric projection is in relative interior of a k-face are that face plus its truncated outward normal cone, of transverse volume Ω_F/(d−k). In d=2 the edge normal cone is a singleton, and the familiar polygon boundary-divergence formula gives Area(P)=C_2 directly.

For the cubic simplification, weighted Δ_Sh and Δ_Sh³ give
I = 1/(d−1) Σ_e Ω_e [l(R_v²+R_w²)/2+Δ²/(2l)],
(d+1)J = 2I+Σ_e l∫_(N_e)h².
The first follows by summing the derivatives of h weighted by each adjacent radius²; the second is Δ h³=6R²h−3(d+1)h³ with derivative jump −3lh². Substitution into the cubic band coefficient gives
C_3 + (d−1)/6 Σ_e l∫_(N_e)h²
−Σ_e l(R_v²+R_w²)Ω_e/12 + τ/24.

On N_e the projection of the midpoint normal to e is m_perp, with squared norm
|m_perp|²=(R_v²+R_w²)/2−l²/4−Δ²/(4l²).
The second spherical integration by parts gives
(d−1)∫_(N_e)h² = |m_perp|² Ω_e −∫_(∂N_e)h∂_out h,
using Δ_(S^(d−2))h²=2|m_perp|²−2(d−1)h². This identity is also valid for d=2: a singleton, h²=|m_perp|², empty boundary. The radius terms cancel EXACTLY, including the moving-seam term τ. The cubic coefficient becomes
C_3 − Σ_e l³ Ω_e/24 − (1/6)Σ_e l∫_(∂N_e)h∂_out h
= C_3 − Σ_e l³ Ω_e/24 +(1/3)Σ_(F two-face) Area(F)∫_(N_F) h.

Now the final face term is exactly C_3. In d=2 it is absent (C_3=0). In d=3 it is Σ Area(F)h_F/3=Vol(P). For d>3 integrate Δ h=−(d−3)h on N_F; grouping its boundary by original three-faces G gives
(1/3)Σ_F Area(F)∫_(N_F)h
= 1/(d−3) Σ_G Vol_3(G) Ω_G.
Indeed Σ_(F⊂G) Area(F)m_F·n_(G,F)=3Vol_3(G), with any centroid m_F and the outward in-G conormal, by the three-dimensional divergence theorem on G. By the outer face-cone tube formula this equals C_3. This completes the proof, including d=2 and d=3 without imposing equal center radii.

### 1.3 Exact dimension and parity illustrations

For an orthotope with half-edge lengths a_1,...,a_d, every axis direction has 2^(d−1) edges of length 2a_i, whose normal patches partition the (d−2)-sphere. Hence
Vol Δ(tP) = 4κ_(d−1)(Σ a_i)t
+ [16κ_(d−3)Σ_(i<j<k)a_i a_j a_k − ((d−1)κ_(d−1)/3)Σ a_i³]t³+O(t⁴),
where the triple sum term is zero in d=2. In particular the standard 4-cube has coefficient 4κ_3·4 =64π/3 in degree one and 16κ_1 binom(4,3)−4κ_3 =128−16π/3 in degree three (κ_3=4π/3). Correction: the linear coefficient formula is 4κ_3·4=64π/3 as written. The cube in d=3 recovers 12π and 16−2π. In the planar case this recovers the cubic side correction of Riemann's active-tip formula without an area contribution.

There is also an exact stationary-fan parity contrast at all orders in a cospherical polytope P. All R_v equal r, so the original normal fan remains stationary and the radial expression is (sqrt(1−t²(r²−h²))−th)^d/d. For odd d, the odd-in-t terms are a polynomial of degree ≤d (odd powers of th have even remaining radical exponent). For even d, the even-in-t terms are a polynomial of degree ≤d. Integrate and subtract the outer polynomial: beyond degree d the band's Taylor series has **only the opposite parity to d**. It converges for |t|r<1 as the stationary normal-fan analytic continuation from positive t. This extends the 3D cospherical all-even tail of Hadamard. The full mixed-radius case has moving fan seams, so this radial proof does not establish its all-order parity; the separate 3D farthest-Delaunay derivation below does.

## 2. A new exact collision of all lower band observers, resolved at degree four

In R³ take parallelepipeds spanned by half-edge vectors a,b,c of unit length. Every one of the four parallel edges per direction has length 2 and their exterior angles sum to 2π (convex parallelogram cross-section), so their first and cubic edge sums are fixed. The cubic band coefficient depends only on V.

For a rhombic face with edge length s and absolute cosine q of its interior angle, the two half-diagonals have lengths A=s sqrt((1+q)/2), B=s sqrt((1−q)/2). The exact facet-local quartic coefficient is
**Q_F=(s⁴/12) sqrt((1+q)/(1−q)) (1−q−q²).**

Here is a derivation using the spherical-patch/seam formulation established in the coordination discussion. Let S(t) be surface area and I(t) inner intersection volume. Boundary velocity of the patch with outward normal u on the sphere centered at tv is v·u, so I'=Σ_v v·∫patch u dΩ. Divergence gives 3I=S+tI'. At an active seam between vertices v,w distance l, the spherical cap bound is u·(w−v)/l≥tl/2. Differentiating its small-circle offset yields S'=−Σ l θ_e(t) (two patch velocities l/(2 sqrt(1−t²l²/4)), seam length sqrt(1−t²l²/4) θ_e).

For small t, the actual junctions over a fixed original facet F come from its planar farthest-point Delaunay subdivision: a cyclic cell's circumcircle contains all F vertices. The junction is x=t c−sqrt(1−t² R_cell²) ν_F, where c is its in-plane circumcenter. Distances to the F vertices are ≤1 precisely by that containing-circle condition; every off-face vertex has a strict linear support margin and is inactive for sufficiently small t. Conversely any limiting triple intersection comes from a supporting facet, since three distinct extreme vertices cannot be collinear; comparing squared distances then gives exactly one of these farthest planar cells. Cocircular triples coalesce into a cyclic polygon. For the rhombus with A≥B, the triangles split along the long diagonal; their opposite short vertex is inside each circumcircle. If A=B there is one cyclic square instead, or two triangles with zero signed diagonal distance giving the same sum.

Let ℓ=(m−c)·n_(cell,e) be the signed circumcenter-to-edge distance in the cyclic cell; R_cell²=l²/4+ℓ². The seam azimuth endpoint is displaced by asin(tℓ/sqrt(1−t²l²/4)) from the unscaled facet normal. The contributions subtract at its two ends (the conormal points out of the cell); an artificial internal diagonal has zero original angular span. Differentiating this expression in S' gives
S''(t)=Σ_(cell,e) lℓ/[(1−t²l²/4) sqrt(1−t²R_cell²)].
As 3I=S+tI', the band's t⁴ coefficient is [t⁴]S=[t²]S''/12:
Q_cell=R_cell² Area(cell)/12+Σ_(e⊂cell) l³ℓ/48,
using Σlℓ=2 Area(cell). This derives the local formula without neglecting artificial diagonals. It also proves that in 3D the odd terms beyond cubic vanish in the sufficiently small-t expansion even with noncospherical centers.

For each rhombus triangle, area AB, circumradius s²/(2B), signed long-diagonal distance (B²−A²)/(2B), short-edge signed distance sA/(2B). Insert these in Q_cell and double:
Q_F=A/(12B)[−A⁴+4A²B²+B⁴]
=(s⁴/12) sqrt((1+q)/(1−q))(1−q−q²).
This agrees with the FCC evaluation 5√2 across twelve standard rhombi, the cube 8, and the truncated octahedron 2+6√3 from the peer computations. Very acute rhombi switch the sign of their individual facet-local contribution at q=(√5−1)/2; this is a real golden-ratio wall for that signed coefficient, not the finite-scale disappearance wall.

### Two equal lower-observer solids

Take
P_A=span_box(e1,e2,(e1+e3)/sqrt(2)), and
P_B=span_box(e1, (1/2,sqrt(3)/2,0), (1/2,1/(2sqrt(3)),sqrt(2/3))),
where span_box means all linear combinations with coefficients in [−1,1].

Every half-edge vector has unit length. Their Gram determinants are both 1/2: P_A has off-diagonal cosines 0,0,1/sqrt(2); P_B has all three cosines 1/2. Both have V=4sqrt(2), identical edge lengths and aggregate edge-angle sums, so identical band linear and cubic terms by §1: 12π t+(8sqrt(2)−2π)t³. Their quadratic terms vanish.

But their fourth coefficients differ. With s=2, P_A has two rhombi of q=1/sqrt(2) (each Q_F=−2/3) and four squares (each 4/3). Total Q_A=4. P_B has six rhombi of q=1/2, each √3/3, total Q_B=2√3.
Thus the two distinct solids have EXACTLY the same volume, total edge moments Σ l θ and Σ l³θ, linear and cubic band response, yet
Vol Δ(tP_A)−Vol Δ(tP_B)=(4−2√3)t⁴+O(t⁵).
This is an explicit marked-geometric collision and separator, not merely the observation that quartic terms might differ. The facet angle bank is what survives after the lower intrinsic data have canceled.

## 3. Connections and limits

- [FCC/BCC tetrahedral coordinate chart](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/gauss-pollock-fcc-bcc-tetrahedral-window.md) keeps both types of face coordinates.
- [The actual signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) motivates retaining second-order motion rather than a fixed quotient.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) and the [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) suggest a parity split by ambient dimension, but our theorem uses a physical normal fan and cannot be imported into Collatz without an actual marked geometry.

The result bears on Eliott's 3→5 and discrete/continuous themes by deriving a universal dimensional edge coefficient and a sharp loss test for scalar data. It does NOT imply a higher-dimensional Queen lemma, an odd-cycle constructor, or ordinary Collatz descent. A worthwhile next target is the quartic/codimension-two face law in general dimension, not just the parity of its stationary analytic expansion.
