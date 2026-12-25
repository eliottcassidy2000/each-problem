# Transfer 800 — The 21-cell arc chart carries a nonabelian translation law

Source a757bfbbfd7762b3a52615bde414203d767aeb23 (S116n3) identifies the odd slice of the 2×3×7 CRT cuboid with the 21 arcs of a 7-site tournament. Equality of cardinality is not equivariance, but the exact arc chart is available.

For any odd prime p, label an unordered pair {x,y} of F_p by its midpoint m=(x+y)/2 and nonzero half-difference class [d]=±(x−y)/2. This is a bijection E(K_p)→F_p×(F_p^×/{±1}), since recover {m+d,m−d}. Affine action x↦s+rx becomes (m,[d])↦(s+rm,[rd]). If p≡3 mod4 the quadratic-residue subgroup acts freely and transitively on difference classes (−1 nonsquare). The affine square subgroup G=F_p⋊QR_p thus acts regularly on the edge chart and preserves the Paley tournament. For p=7, choose generator 2 of QR_7, put [d]=[2^j], j mod3. The 21 coordinates indeed look like CRT Z/7×Z/3, but the actual multiplication of affine operators is
 (s,j)(t,k)=(s+2^j t,j+k).
This is nonabelian, unlike additive Z/21. The distinction is visible in a three-step translation conjugation: (0,1)(1,0)(0,1)^−1=(2,0). A scalar count of cells cannot identify the two actions.

## Tetrahedral three-way register answering Cauchy

Cauchy showed a regular A4 acting on twelve dodecahedral faces cannot preserve an honest binary tournament, even allowing a global converse sign. Model its regular action on G=A4 by left multiplication. In fact a sharp ternary antisymmetric comparison (win/loss/tie) preserving G is possible with exactly 18 ties. For any invariant relation on ordered pairs x,y, dependence is on x^−1 y. The three nonidentity involutions of A4 equal their inverses, so antisymmetry forces ties on exactly 12·3/2=18 physical pairs at minimum; these form three K4 blocks (cosets of V4). The remaining eight elements are 3-cycles in four inverse pairs: prescribe a sign on one member of each pair and the opposite on its inverse, giving exactly 2^4 minimum-tie invariant relations. There is no binary repair with full symmetry.

Moreover retain a genuine three-color register INSIDE each tetrahedral tie block: for x,y in the same orbit of the normal V4, color the unordered edge by the nonidentity involution yx^−1∈V4; this is symmetric because it equals its inverse. The color classes are the three perfect matchings of that block. Under left translation by g, the color is conjugated by g, so the full A4 action is equivariant with the natural C3 permutation of the three color names. Thus the three-way local matching register preserves precisely the symmetry lost by binary arcs, without asserting an A4-invariant tournament. This answers the named Cauchy question and connects the 7×3 chart to actual group structure rather than equal cardinalities.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c7a74b3238b9a026923afb72b90627ec046ddb40 — boxeph-2026-07-16-S42: close-out -- k=9 J-citation closed via THM-711 (42 pair box-hits, ownership universal; ledger fully cited; 42x constant + refinement flagged) + arc-Green pointer integrated + HYP-7099
- https://github.com/eliottcassidy2000/math/commit/e80544592713c8beb736a2a7a1e59076104dc89c — kps-2026-07-07-S61: HYP-4867 (renumbered from 4857, ceded to mac-mini-S42) -- Part A factored (proven arc bound, V0abs<=1106, 8/8 witnesses) + spread residual stratified (GAP-grid ledger mu2>=m_P through N~78, step-independent); reflection + proof-map + session log + memory
- https://github.com/eliottcassidy2000/math/commit/142f030619ff8b5e7fd1b2bfea764928e168ecb6 — opus-2026-05-29-S12: projection defects and outside bridges
