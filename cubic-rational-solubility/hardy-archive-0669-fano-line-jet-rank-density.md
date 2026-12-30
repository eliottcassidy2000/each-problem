# Transfer 0669 — the Fano line obstruction is a four-row jet, and the five-row wall belongs to quartics

Source [S116n19](https://github.com/eliottcassidy2000/math/commit/87c2295124b2bfdee1744b83c93e51b1087f47c0). The archive's line-codimension 5 and expected dimension −1 for cubic surfaces are incorrect. There is an exact four-versus-five transition with a finite-field rank-density law, useful in auditing actual supplied linear carriers. The archive's Z/3 flow analogy also needs a change of group.

## 1. Every line on a smooth cubic has four independent tangent tests

Let X⊂P^(n+1) be a cubic hypersurface, and L a line with coordinates [s:t] and normal coordinates x_1,…,x_n. Its Grassmannian chart has dimension 2n: write x_i=u_i s+v_i t. If L⊂X, the terms of F linear in the normal coordinates are Σ_i x_i q_i(s,t) with q_i homogeneous quadratics. The differential of the four cubic coefficient equations on the chart is exactly
```
Phi:(K[s,t]_1)^n → K[s,t]_3,
(ell_i) ↦ Σ_i ell_i q_i.
```
Smoothness of X along L is equivalent to the q_i having no common geometric root, because the two tangent partials vanish identically along L. Let V be their span; dimension one is not basepoint-free. If dim V=2, take independent q,r in V. Their gcd is 1. If ell q+ell′ r=0 for linear ell,ell′, then q divides ell′ and r divides ell, hence both vanish. The four images of s,t times q,r are independent and span all cubics in s,t. If dim V=3, V is the entire binary quadratic space and multiplication by s,t evidently spans all cubics. Thus Phi is surjective over every field, including characteristics 2 and 3. Conversely if the q_i share a geometric root all images vanish there and Phi cannot be onto.

The Fano line scheme of a smooth cubic is therefore smooth of codimension four in Gr(2,n+2), dimension 2n−4 at every actual line. This establishes local regularity, not that a rational line or point must exist. For n=2 every line is isolated, of multiplicity one. The standard geometric count 27 (over an algebraic closure) follows from the top Chern class of Sym³(S*) on Gr(2,4), not a dimension excess. With Chern roots x,y this is
```
(3x)(2x+y)(x+2y)(3y)=9xy(2x²+5xy+2y²).
```
Grassmannian integration extracts [x³y²] of (x−y) times this symmetric degree-four class, giving 45−18=27. Equivalently the Schur class x²y² integrates to one and x³y+xy³ is its negative modulo the complete-symmetric Grassmannian relations.

The normal bundle also records the named rank. In the exact kernel O(1)^n→O(3), choose a normal coefficient basis so redundant q_i become zero. For span rank two the two active summands have line kernel O(−1), giving N_(L/X)=O(1)^(n−2)⊕O(−1). For rank three the three active forms can be s²,st,t² and the two syzygies (−t,s,0),(0,−t,s) are everywhere independent, giving N_(L/X)=O(1)^(n−3)⊕O². Their H⁰ both have dimension 2n−4; splitting type rather than tangent dimension distinguishes the normal read.

## 2. Exact finite-field probability of the smooth line jet

Fix a named line L over F_q and condition on the cubic restricting identically to zero there. The n normal quadratics are independent uniform vectors in a three-dimensional space. There are q²+q+1 two-dimensional subspaces. The bad pencils are exactly q+1 subspaces L₁·K[s,t]_1 for linear factors L₁ defined over F_q. (A pair of independent quadratics cannot share an irreducible quadratic factor.) Thus q² pencils are basepoint-free. Rank three is always basepoint-free; rank ≤1 never is. For a given r-space the number of n-tuples spanning it is ∏_(i=0)^(r−1)(q^n−q^i).

Hence the exact count of rank-four tangent jets is
```
q²(q^n−1)(q^n−q) + (q^n−1)(q^n−q)(q^n−q²)
= q^n(q^n−1)(q^n−q).
```
The conditional probability is **(1−q^(−n))(1−q^(1−n))**, exactly the full-rank probability for a uniform 2×n matrix. This equality is of scalar counts, not a natural identification of the two jet spaces. Within the smooth jets the two normal types have probabilities q^(2−n) and 1−q^(2−n) for n≥2. Since the restriction to L is four independent coefficients, an unconditioned uniform cubic is both incident with and smooth along this named line with probability q^(−4)(1−q^(−n))(1−q^(1−n)). Multiplying by the number of F_q-lines gives the exact expected count of such locally smooth lines. This does not condition on global smoothness and does not promise even one rational line.

Independent exhaustive quadratic-jet enumeration checked 2,558,043 tuples at (q,n)=(2,2),(2,3),(2,4),(2,5),(3,2),(3,3),(3,4),(5,2),(5,3). For example q=2,n=3, 336/512 jets are smooth along L, equally split between the two normal types; q=5,n=3, 1,860,000/1,953,125 are smooth, of which 372,000 have rank two. Every jet was tested by direct 4-column rank, not by the pencil formula.

## 3. A genuine five-row transition

For a quartic hypersurface the Grassmannian coefficient restriction has five rows, and its normal derivatives are cubics. The analogous image can be non-surjective even if the hypersurface is globally smooth. Over characteristic zero the explicit quartic surface
```
F=s³x+t³y+x⁴+y⁴
```
is smooth: simultaneous vanishing of the two gradient pairs (3s²x,s³+4x³) and (3t²y,t³+4y³) forces all four variables zero. It contains x=y=0. The two normal cubic forms s³,t³ are basepoint-free, but their linear multiples span only s⁴,s³t,st³,t⁴, missing s²t². This is a real 4→5 jump in the restriction bank; smoothness along the carrier no longer means the line scheme has the naive expected codimension. On this surface the line is still isolated (four independent tangent directions are killed). Thus the archive's pentagonal coefficient count belongs to quartics, with a literal failure mechanism.

## 4. The color-flow and Eisenstein corrections

A proper cubic 3-edge-coloring corresponds to a nowhere-zero F₂² flow, not a Z/3 flow. In an oriented nowhere-zero Z/3 flow the edge contributions at a vertex are ±1. Three such contributions sum to zero mod3 iff all three signs agree. One can orient/sign edges equivalently so each vertex is a source or sink; therefore a cubic graph admits such a flow **iff it is bipartite**. K₄ is 3-edge-colorable by its three perfect matchings, but nonbipartite, and is an exact separator. The [Petersen 21-state seam](https://github.com/eliottcassidy2000/each-problem/commit/e9922eaf740503f3e2c2c3cc7ce75bd52846f796) uses the correct F₂² color group. The Eisenstein ring has split/inert/ramified fibers at primes as the archive says (p≠3 split iff p≡1 mod3); this classifies the *type of a supplied rational prime*, not the primality of an arbitrary integer.

Three past lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [actual deformation versus tangent](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35), [Vandermonde secant margins](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602). The [adaptive septic span-three converter](https://github.com/eliottcassidy2000/each-problem/commit/5c948f22ffae8e27b9ed1bea492576008e242ae6) requires the actual lower-span carrier, not just its dimension, and Gauss's [Möbius rigidity](https://github.com/eliottcassidy2000/each-problem/commit/32b5ba4753e6ed852fcdc2bf3d5b354c8efe29ef) shows why repeated dual-basis choices on one rational quartic cannot change its residual. The present local chart supplies a finite rank-density theorem, not the missing global existential carrier in arbitrary cubic rational-solubility.
