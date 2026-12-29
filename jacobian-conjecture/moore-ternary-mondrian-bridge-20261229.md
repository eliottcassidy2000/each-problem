# Three-to-five, ternary inverse trees, and the 24-tile affine exclusion bank

2026-12-29. Companion to [the exact all-order monodromy theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a6aabd3d96bd44512ce9b8c2b4a6dcd7b0c70ebb). Sources: [Thompson's pinned cubic reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9), [Freeman's perfect Mondrian repository](https://github.com/FreemanSlaughter/perfect-mondrian), and the original Alpöge map as written in Thompson's [derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md). These bridges are exact but do not resolve the arbitrary planar Keller conjecture.

## 1. Literal degree 3 → 5

For G=I+H, H homogeneous cubic over characteristic zero, formal inversion begins
G^{-1}(y)=y−H(y)+DH(y)H(y)+ terms of degree≥7.
Degree 5 is the first possible correction to the first cubic inverse. Because each ternary internal vertex increases leaf count by two, the homogeneous components are sums indexed by rooted full ternary trees.

**Finite cutoff lemma.** If DH·H=0 identically, G is a polynomial automorphism with inverse I−H. Indeed D=H·∇ is a derivation and D²x_i=0; applying Leibniz to any monomial shows D is locally nilpotent, and exp(sD)(x)=x+sH(x), exp(sD)(H)=H. So H(x+sH)=H(x). Conversely if I−H is an inverse, its homogeneous degree-five composition term must vanish.

If dim=2 and det DG=1 then nilpotence of DH follows by homogeneity, since det(I+s²DH)=1 for every s. Write H=(P,Q) with P=x³p(y/x), Q=x³q(y/x); det DH=3x⁴(pq'−p'q)=0 implies P,Q proportional (handling an identically zero coordinate separately). Hence H=u f for a constant vector u; trace DH=u·∇f=0, and DH H=0. Thus *every planar cubic-homogeneous Keller map terminates at the cubic rung*. This is not a proof for all planar polynomials, since the general cubic reduction increases dimension.

In the supplied 24-dimensional example, a two-coordinate marked input w=e₂+e₂₄ suffices. Directly substituting the listed cubic monomials gives
H(w)=4e₃+3e₅+9e₇+7e₁₃+e₁₆,
DH(w)H(w)=9e₉.
For instance H₉=3u₂u₂₄u₃−u₂u₂₄u₅, so its degree-five response is 12−3=9. This is a literal new direction independent of w and H(w), not a mere dimension count. A stronger local obstruction: any 2D linear subspace W with H(W)⊂W and containing w has nilpotent restricted derivative on W; the planar argument forces DH(w)H(w)=0 there. In this example no such invariant plane can contain w.

One warning on observers: in the same displayed map H(P)=0 at P=−e₃/4+e₂₄. Consequently on the full line through P the local formal inverse is the identity, although the explicit Q≠P satisfies G(Q)=G(P)=P. Even all formal inverse coefficients on one marked ray may miss the collision.

## 2. Exact ternary-tree singularity on a genuine inverse branch

For the original three-variable map write r=1+xy, v=y+1/x, and use outputs a,b,c. On b=0, c=1, and the branch through (x,y,z)=(1/2,0,0), the original formulas give b=y+3a/v and
a x²=r(r+1)−r³ c/x.
Using r=xv, obtain v³−2v²=2a and x=v/(v²+3a)=2/[v(3v−4)].

Set s=−a/4 and T=2/v. Then the actual local inverse obeys
T=1+sT³, x=T²/[2(3−2T)].
Thus T is the generating function of ordered full ternary trees (first coefficients 1,1,3,12,55,273,1428). By Lagrange inversion,
2x(s)=d(sT²)/ds=Σ_{n≥0} binom(3n+1,n)sⁿ.
The first coefficients are 1,4,21,120,715,4368,27132. Exact series multiplication checked the identity through degree25.

On the positive real branch s=(T−1)/T³, the first critical point is T=3/2, s=4/27. As s approaches 4/27 from below, x diverges; Taylor expansion gives
4/27−s ~ (16/81)(3/2−T)² and x ~ 1/[4√(4/27−s)].
So the 27=3³ ternary threshold is not just a numerical echo: it is literally the radius at which the marked inverse branch exits to infinity while the Jacobian of the original map is constant nonzero. Because the coefficients are nonnegative and the real branch is regular for s<4/27, no smaller radius occurs (alternatively apply the standard ternary-tree coefficient formula). This complements the five-sheet monodromy proof: the infinite tree series and its finite branch-cycle gluing describe the same mechanism on different charts. The general degree-five Fermat/Platonic analogy must not be mistaken for a proof of Fermat-prime finiteness.

A separate simple target slice gives every fiber: for b=c=0 and a≠0 there is (0,0,a) and precisely the pair
(x,−3/(2x),13/(2x²)), x² a=−1/4.
For a=0 only the origin occurs. If x≠0 and r≠0, b=0 gives (xy)r=−3x²a and c=0 gives x²a=r(2+xy), forcing xy=−3/2. If r=0, b=−2y≠0, so the excluded chart contributes nothing. Thus the extra pair escapes to infinity as a→0. The root on the axis never detects the pair by its local inverse alone.

## 3. Mondrian: finite affine branch exclusions

Let rectangles have equal area E, with distinct ordered widths w_i and heights h_i=E/w_i. Independent positive scalings (u,v) of the axes preserve tiling and equal area. In the single slope ρ=u/v, a square or a rotated congruence between tiles i,j occurs exactly at ρ=E/(w_i w_j), including i=j for squares. Thus the complete forbidden-slope set is finite, with ≤k(k+1)/2 entries. One must keep the unordered marked pair, not count the number of failures alone; different pairs can prescribe the same wall.

For the exact 24-piece layout, the source coordinates were read, and all 276 disjointness pairs, equal areas and containment were independently checked. The 300 marked slope equations collapse to exactly 262 distinct rational walls:
* 24 square slopes, 240 rotated-pair slopes, intersection 2.
* 228 walls contain one equation, 30 contain two, and 4 contain three.
* The four triple walls are 8/7, 24/35, 6/7 and 11/14.
* At slope 2, two pairs collide: (1,11) and (2,18), with one-based source labels. This is exactly the obstruction to halving the vertical coordinate of the displayed 16,128×13,200 rectangle. At slope 1, none. At 275/336 the canvas becomes square and no wall is hit.

Replay using the source CSV (width, height columns):
```python
import csv
from fractions import Fraction
from collections import Counter
from itertools import combinations_with_replacement
rows=list(csv.DictReader(open("rectangular24_coordinates.csv")))
W=[int(r["width"]) for r in rows]
H=[int(r["height"]) for r in rows]
walls=Counter(Fraction(H[j],W[i])
              for i,j in combinations_with_replacement(range(24),2))
assert len(walls)==262 and Counter(walls.values())=={1:228,2:30,3:4}
assert walls[Fraction(2)]==2 and walls[Fraction(275,336)]==0
```

This proves the exact affine wall census, not global minimum-piece classification; the source's reported 24-piece lower bound relies on its upstream search. The common 24 in the explicit cubic reduction and this tiling is a useful prompt, but neither minimum follows from the other. Compare the 24 rotational symmetries of a cube and the 60 of a dodecahedron: the latter now actually occurs in the five-sheet cover, whereas the 24-variable and 24-piece constructions have different constraint models.

## Archive continuations

The matching-marked Petersen graph on the unordered pair fiber is a direct structural carrier for the previous two-sheet/three-sheet comparisons. The [fixed-return named overlap bank](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b) is a useful analogy: the exact endpoint type decides the transfer, not simply the support deficit. The [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) and [the marked finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) distinguish the observed series from its global branches. The next worthwhile planar target is to rule out the simultaneous branch-cycle and nonproperness mechanism for plane Keller maps, not to force the series to truncate from its first two coefficients in arbitrary degree.
