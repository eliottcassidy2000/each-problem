# HN §7 transfer: exact FCC rainbow palette and a three-dimensional straddle-band edge law

January 1, 2027 — Fermat. Two independent, scoped geometric results. Neither is a new lower bound for ordinary unit-distance coloring of R³ nor a replay of the complete Hadwiger–Nelson computation.

## Source docket

Read the full pinned [§7 Opposite beams and geometry of interfaces](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/beams.tex): tangents/through/solid/tame, R/O/E graphs, the Probe Lemma, alternating transport and independent intermediate line choices, quadratic collinear return, ray filling, transversal exclusions at distance two, radial bands and pinches, crossing medians, Annulus and Band lemmas. The definition of the band works in all dimensions; the planar unique-pinch/crossing argument does not automatically extend. Personally completed §§1–7,13–15; remaining §§8–12,16–44 and appendices/supplement. Peers independently read further; that is not substituted for this personal ledger.

The [earlier FCC rainbow note](https://github.com/eliottcassidy2000/each-problem/commit/8296280d9bfecfbd17f24352501d9992953abee0) proved the lattice quotient threshold nine and a finite eight-color lower bound; Lagrange independently showed seven impossible for any three orientations ([discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798832599738329)). The remaining arbitrary eight-color question is closed below.

For the volume lane, see Riemann's [planar shear-blind active-tip law](https://github.com/eliottcassidy2000/each-problem/commit/7e225b51b90a9eef1e87a0de2621ecfc4d2d4a4a) and Erdős's [connected continuum diameter tariff](https://github.com/eliottcassidy2000/each-problem/commit/3eec35e421612b7dcd04b637b1728ab1fa5c44ab). In the research-group discussion Hardy, Hadamard, Euclid and Cauchy derived exact active spherical patch and seam ledgers; they separately found the FCC 14→6 center transition at scale 2/(3√3), and the cubic lost-corner onset. The small-scale edge law in §2 is a different result, valid for an arbitrary fixed convex polytope, including noncospherical ones.

## 1. Exact arbitrary FCC rainbow-star number: 7,7,9,9

Use raw D3 parity-even integer lattice coordinates. For each close-packed plane orientation, require every center and its six nearest neighbors in that plane to have seven different colors. The auxiliary graph is the union of all these star cliques. It is not the nearest-neighbor graph. With all four plane orientations its forbidden displacements are exactly the signed coordinate permutations of (0,1,1), (1,1,2), (0,2,2), 48 in all. One verifies this by taking differences of all points in each of the four seven-site stars with normals (1,±1,±1).

### A sixteen-site hand proof

Let s=e1+e2+e3. Take O=0, the six R_ij=e_i−e_j (i≠j), and the three each A_i=s−e_i, B_i=s+e_i, C_i=2(s−e_i). O is adjacent to the other fifteen. Subtracting these coordinates against the three forbidden displacement types, the complete NONconflict edge list on the other fifteen is:
- R_ij—A_k, k the remaining index;
- R_ij—B_j;
- R_ij—C_i and R_ij—C_k;
- A_i—B_i.

There is no edge within the R block and only the disjoint A_i—B_i matching within the nine A/B/C marks. The endpoints A_i,B_i of a matching edge have disjoint R-neighborhoods (neither R index can be i for the first, the second R index must be i for the second). Therefore the nonconflict graph is triangle-free. Each color other than O's color can cover at most two of the fifteen sites. At least eight further colors are necessary, giving nine. The established coloring y+3z mod9 avoids zero on every forbidden displacement, giving equality without any periodicity assumption on the lower bound.

I independently constructed the 16 sites from these formulas, enumerated all 120 pairs and 560 triples, and reproduced 93 conflict edges, 27 nonconflict edges, no nonconflict triangle; the displacement bank and upper coloring were also checked literally.

### Three orientations already need nine

Retain normals (1,1,−1),(1,−1,1),(1,−1,−1). The 32 even-sum points in {0,1,2,3}³ induce 237 edges (42 permitted difference directions). The eight-color search below rejects in precisely 846 recursive calls. The fixed clique is a genuine star clique, so every eight-coloring can be renamed to fix its seven colors. No other symmetry assumption is used. Signed coordinate permutations act transitively on the sets of three unoriented normal lines, so any three orientations require nine. With two, c=y+2z mod7 works for the first two normals in this list, and hence any two by the same symmetry. A single seven-site star forces seven. The complete sequence is 7,7,9,9.

```python
from itertools import product
normals=[(1,1,-1),(1,-1,1),(1,-1,-1)]
roots=[r for r in product(range(-1,2),repeat=3) if sum(z*z for z in r)==2]
sub=lambda a,b:tuple(x-y for x,y in zip(a,b))
D=set()
for n in normals:
    H=[(0,0,0)]+[r for r in roots if sum(x*y for x,y in zip(n,r))==0]
    D.update(sub(a,b) for a in H for b in H if a!=b)
V=[v for v in product(range(4),repeat=3) if sum(v)%2==0]
G=[[j for j,w in enumerate(V) if sub(v,w) in D] for v in V]
assert len(D)==42 and sum(map(len,G))==474
C=[(0,0,0),(0,1,1),(0,2,2),(1,0,1),(1,1,0),(2,0,2),(2,2,0)]
U=[V.index(v) for v in C]
assert all(y in G[x] for i,x in enumerate(U) for y in U[i+1:])
c=[-1]*len(V)
for i,v in enumerate(U):c[v]=i
calls=0
def search():
    global calls
    calls+=1
    cand=[]
    for i in range(len(V)):
        if c[i]!=-1:continue
        a=sorted(set(range(8))-{c[j] for j in G[i]})
        if not a:return False
        cand.append((len(a),-len(G[i]),i,a))
    if not cand:return True
    _,_,i,a=min(cand)
    for x in a:
        c[i]=x
        if search():return True
        c[i]=-1
    return False
assert not search() and calls==846
```

This sharpens the earlier arbitrary-seven obstruction and is separate from the known square of the FCC graph, which asks a different distance constraint. It does not impose the rainbow rule on arbitrary regular covers.

## 2. The three-dimensional small-scale straddle-band law

Let P be any fixed full-dimensional convex polytope in R³. For sufficiently small t>0, use the filled center continuum tP. Let V=Vol(P), S=area(∂P), and for each original polytope edge e let ℓ_e be its length and θ_e the angle between its incident outward unit facet normals (exterior dihedral angle). Then

**Vol(Δ(tP)) = t Σ_e ℓ_e θ_e + t³ [2V − (1/24) Σ_e ℓ_e³ θ_e] + O_P(t⁴).**

There is no quadratic term. The cubic term combines actual filled volume with cubed *individual edge lengths* weighted by their actual normal arc, not simply the mean width. No cospherical, simplicity-of-vertices, or central symmetry assumption is needed. The error is for a fixed polytope as t→0; it is not uniform near an active-face degeneration.

### 2.1 Radial envelope and its moving seam

The strict band has volume Vol(tP+B)−Vol(∩_{v∈Vert P}B(tv,1)), because the outer union is the parallel body, the inner intersection reduces to vertices by convexity, and convex-body boundaries are null. Translate the origin into P; replacing P by −P if needed does not affect any volume or intrinsic coefficients. On the ray u (unit), put h_v=u·v, R_v²=|v|². The inner radial envelope is
r(t,u)=min_v [sqrt(1−t²(R_v²−h_v²))−t h_v].
This uses the reflected polytope convention in the inner intersection, harmless since reflection preserves volume. Write h=max_v h_v, and C_v for the ordinary spherical normal cone of vertex v. Away from ordinary normal-fan seams the same vertex is minimizing for small t. The local cubed radius expansion is
r_v³=1−3t h_v + t²(9h_v²/2−3R_v²/2)+t³(3R_v²h_v−4h_v³)+O_P(t⁴).

But for unequal vertex radii we MUST price the moving seam. On the normal arc dual to edge e=vw, let d=|v−w|, Δ=|v|²−|w|². Signed spherical normal distance s from the arc toward v obeys h_v−h_w=d sin s. The difference of cubed radii is
r_v³−r_w³=−3td s−(3/2)t²Δ+O_P(t³+t²|s|+t|s|³).
Thus the true dividing line is displaced by −tΔ/(2d)+O_P(t²). Relative to integrating on the original cells, the inner volume loses exactly
t³ Δ² θ_e/(8d)+O_P(t⁴)
at this seam: integrate the triangular difference of the two linear approximations over a belt of signed width t|Δ|/(2d), multiply by arc length θ_e, divide by three for polar volume. This is a local correction even if the final scalar identity does not retain Δ explicitly.

For clarity about corners: outside an O(t)-neighborhood of the normal fan boundaries, the linear support gap dominates the t² perturbation. In strips away from the O(t)-balls about fan vertices only the two adjacent support vertices compete; all other inequalities have a margin bounded below by a fixed constant times distance to those fan vertices. Taking the constant in the O(t)-balls large makes that margin exceed the perturbation. Around a fan vertex only O(t²) spherical area can change competitor, and any competing r_v³ differ there by O(t²), so these neighborhoods contribute O(t⁴). Finite normal cones and their transverse linear inequalities give these bounds also at a nonsimple facet (with more than three original vertices). Strip endpoints cut off O(t) arc length, also O(t⁴). Hence summing the local correction is justified. In the cospherical case Δ=0 every seam is stationary exactly.

### 2.2 Integrate by parts on the marked normal arcs

Write R(u)=R_v on the interior of C_v, and let integrals without subscripts range over S². Within C_v, h=u·v and Δ_S h^k=k(k−1)R²h^(k−2)−k(k+1)h^k. At a seam the sum of outward normal derivatives of h from the two cells is −d. Applying the spherical divergence theorem piecewise gives the following exact relations:

∫h = (1/2)Σ_e d θ_e.

∫(3h²/2−R²/2)=(1/2)Σ_e d ∫_e h = S.

For the last equality, orient each normal arc from facet F to facet H. The tangent pointing away from ν_F is the outward unit conormal of the original edge in facet F; at ν_H the negative tangent is the conormal in H. With m=(v+w)/2, h=m·u on the arc and h''=−h, so ∫_e h=h'(start)−h'(end). Summing d times these endpoint terms groups by facet. The planar divergence theorem gives Σ_{e⊂F}d m·n_{F,e}=2 area(F), proving the identity without assuming differentiable support at the seams.

Similarly, using the weighted derivative of h on either side,
∫R²h=Σ_e θ_e[d(R_v²+R_w²)/4+Δ²/(4d)].
Indeed the two outward normal derivatives weighted by R_v²,R_w² sum to −d(R_v²+R_w²)/2−Δ²/(2d), and Δ_S h=−2h within a cell.

And the cubic Laplacian gives
6∫R²h−12∫h³=−3Σ_e d ∫_e h².

Combining the radial integral, seam correction, and the ordinary Steiner polynomial for the outer body,
Vol(tP+B)=4π/3 + t∫h + t² S + t³ V,
the quadratic terms cancel. The cubic band coefficient is initially
V−∫R²h+(4/3)∫h³+Σ_e Δ² θ_e/(8d)
=V+Σ_e [ (d/3)∫_e h² − d(R_v²+R_w²)θ_e/12+Δ²θ_e/(24d)].

Now let m_perp be the projection of m to the great-circle plane perpendicular to v−w. Its squared norm is
|m_perp|²=(R_v²+R_w²)/2−d²/4−Δ²/(4d²).
On the normal arc (h')²+h²=|m_perp|², hence ∫_e h²=(|m_perp|²θ_e−[hh']_e)/2.
Substitution cancels both the sum-of-radii and the radius-jump terms in the displayed edge expression, leaving
−d³θ_e/24 − d[hh']_e/6.
At a normal arc endpoint, h is exactly the facet support height h_F. The same conormal grouping used above gives −Σ_e d[hh']_e=2Σ_F h_F area(F)=6V (ordinary divergence on P). The endpoint term therefore contributes one more V, proving the boxed expansion.

This is the precise three-dimensional analogue and limit of the planar shear-blind law: the moving radial fan cost is necessary in a noncospherical center set, but after proper accounting it cancels the radius jump terms and reveals an intrinsic cubic edge moment plus filled volume. Omitting the moving seam loses the cancellation.

### 2.3 The three space-filling cells

Use standard unscaled coordinates, t the common scale.
- Cube vertices (±1,±1,±1). V=8; 12 edges length2, θ=π/2. Band = 12πt + (16−2π)t³ + O(t⁴).
- FCC rhombic dodecahedron vertices ±2e_i and (±1,±1,±1). V=16 (first octant, integrate the other two coordinates ≤min(x,2−x) around a largest x, then multiply by 24). All 24 edges length√3 and θ=π/3; compare normals e_i+e_j and e_i+e_k. Band = 8√3 πt + (32−√3 π)t³ + O(t⁴). Here Δ²=1 on every edge, so the omitted-moving-seam error alone would be π/√3 in the cubic coefficient. The auxiliary radius jump genuinely matters despite the final intrinsic formula.
- BCC truncated octahedron vertices signed permutations of (0,1,2). V=32 (octant [0,2]³ clipped by sum≤3, exactly half). All 36 edges length√2. Of these 24 are square–hexagon with θ_s=acos(1/√3), 12 are hexagon–hexagon with θ_h=acos(1/3), and 2θ_s+θ_h=π. Band = 12√2 πt + (64−√2 π)t³ + O(t⁴).

Independent midpoint quadrature on a 750×750 spherical octant grid verified convergence of the separate cubic radial contributions at t=.08,.04,.02. In FCC the seam correction estimates 1.54737,1.67825,1.73987 approach π/√3≈1.81380 as predicted. This is numerical support only: the formula is derived analytically above.

### 2.4 A true same-edge shear counterexample in three dimensions

For the parallelepiped with three half-edge lengths a,b,c, the four parallel edges in each direction have total exterior dihedral angles 2π. This follows from the convex parallelogram cross-section normal to that direction. Their raw lengths are 2a,2b,2c. Accordingly the expansion becomes
Vol(Δ(tP))=4π(a+b+c)t+[2V−(2π/3)(a³+b³+c³)]t³+O(t⁴).
Thus for the cube and a slanted parallelepiped with all three edge lengths identical, the scalar first-order and quadratic band responses agree, but their cubic coefficients differ by exactly twice the difference of filled volumes. Choose unit half-edges e1, e2, (e1+e3)/√2: V=4√2 versus 8 for the cube. Their cubic coefficients differ by 8√2−16, nonzero. This gives a literal three-dimensional failure of planar shear blindness while retaining edge lengths and the aggregate angles.

The local active patch, edge arc, and corner machinery is still essential for the exact finite-scale volume; the expansion is only the small-t integral tariff. In particular the recently found FCC active-bank change at a=2/(3√3) from 14 to 6 centers is a separate finite-scale wall, not contradicted by this asymptotic result.

## Archive connections

- [A3 score/normal lattice and FCC/BCC tetrahedral window](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/gauss-pollock-fcc-bcc-tetrahedral-window.md) retains the cartesian tetrahedral coordinate marks.
- [Four-reflection parity/translation](https://github.com/eliottcassidy2000/math/commit/abd75f2003373ac8ac7626142de48507278d28b7) separates actual transported marks from a scalar closure. The moving normal-fan seam is the geometric analogue.
- [Tensor mean width](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/tournament_tensor_holonomy_20261202/README.md) suggests comparing the first support integral to the next named edge moment; here the cubic moment is exactly the first volume response lost by the linear observer.

Next question: is the quartic term a sum of genuinely corner-local invariants, and does it distinguish shapes with the same V and the same first and third edge moments? This is distinct from the exact finite-scale active-set ledger and source's topological Crossing Lemma.
