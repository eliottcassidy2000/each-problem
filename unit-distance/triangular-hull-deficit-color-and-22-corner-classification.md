# Triangular-lattice hulls: a four-term deficit identity and the 22-site corner proof

For a connected n-site set in the triangular lattice with unit steps ±(1,0), ±(0,1), ±(1,−1), write E for its edge count and R=3n−E for the sum of occupied interval-run counts in the three directions. Let H be its tight lattice strip hull
\[
0\le x<A,\quad 0\le y<B,\quad \ell\le x+y<\ell+C.
\]
Set \(w=A+B+C\), \(r=A+B-C-1-\ell\), and \(t=\ell-r\). Then
\[
 R^2+3-12n=(R-w)(R+w)
   +2\bigl[(A-B)^2+(B-C)^2+(C-A)^2\bigr]+3t^2+12(|H|-n).
\]
All four terms are nonnegative: split runs, strip anisotropy, center offset, and actual omissions. This separates the geometric defects that an undifferentiated perimeter read loses.

Connectedness ensures each projection is a complete integer interval, hence \(R\ge w\). Tightness gives \(0\le\ell,r\le\min(A-1,B-1)\): reaching both vertical extrema and horizontal extrema in the rectangle requires each of the two corner cuts to fit. It follows that \(|H|=AB-\ell(\ell+1)/2-r(r+1)/2\); expand to get the identity. At any exact edge-isoperimetric minimizer \(R=\lceil\sqrt{12n-3}\rceil\), using the known [Davoli–Piovano–Stefanelli formula (11)](https://link.springer.com/article/10.1007/s00332-016-9346-1), the hull size forces \(w=R\), so all three directional projections are line-convex and
\[
 |H|-n\le \left\lfloor (R^2+3)/12\right\rfloor-n.
\]
Minimizers are connected: while disjoint, move a component by a translation so its leftmost point is adjacent to a rightmost point of the rest on the same horizontal line, with no overlaps and at least one added edge. The identity also bounds each of the four costs for a connected near-minimizer; it is not a replacement claim for the sharp known Wulff-law constant.

## A three-color imbalance bound that does not grow with the hull

Let ζ be a primitive cube root. Color by x−y mod 3, and put \([k]_z=1+z+\dots+z^{k-1}\). Write \(z_H=\sum_{(x,y)\in H}\zeta^{x-y}\). Then
\[
 z_H=[A]_\zeta[B]_{\bar\zeta}-
       {\bf1}_{\ell\equiv1\ ({\rm mod}\ 3)}-
       \zeta^{A-B}{\bf1}_{r\equiv1\ ({\rm mod}\ 3)}.
\]
On each removed corner diagonal the color sum cycles as 1,−1,0 starting at the vertex; reflection at the top corner changes the phase by ζ^(A−B). The rectangle itself contributes just its A,B residues modulo 3. In color counts up to a common additive constant, if A or B is zero mod 3 then the rectangle is balanced. Its two cut contributions hit the same color only if both A,B are zero mod 3. If A and B are equal nonzero mod 3, the rectangle has one excess in color 0 and both cuts have color 0. If A and B are distinct nonzero mod 3, the rectangle has one deficit at the third color, and the cuts can only remove from the other two colors. Thus the maximum color gap is exactly at most 2, with gap 2 iff A≡B≡0 and ℓ≡r≡1 mod 3; then the hull has the sorted counts (a,a+2,a+2). Every connected shape therefore has color gap at most 2+|H|−n. This bound alone does not say which colors are admissible omissions.

## The 22-site census without enumerating subsets of hulls

At E=49 and n=22, R=w=17 and the deficit is 28. Permute the three widths by lattice symmetry and reverse the sign of t if needed. Permuting the strip normals only changes the absolute center mismatch |t| by the corresponding sign convention. The identity leaves just these five hull types:

| (A,B,C), absolute t | |H| | number of translated hulls in the orbit | sorted hull colors |
|---|---:|---:|---|
| (5,6,6), 0 | 24 | 3 | 8,8,8 |
| (5,6,6), 2 | 23 | 6 | 7,8,8 |
| (5,5,7), 0 | 23 | 3 | 7,8,8 |
| (5,5,7), 2 | 22 | 6 | 7,7,8 |
| (4,6,7), 0 | 22 | 6 | 7,7,8 |

The width shortlist follows by sorting three positive integers of total 17 under \(\sum(\Delta A)^2\le14\); then t must be even, and 3t² is charged separately. Equivalently the translated hull counts are the number of distinct ordered width triples multiplied by two when |t|=2. In either 23-site hull, the only eligible omissions are its six corners. Every line contains at least two sites, so any corner is admissible and no other point is: an off-corner point is interior on at least one directional line. Its six corners are all on the two heavy colors (three each). For the 24-site hull, every line contains at least three sites, and a legal omission pair is exactly either two corners, or a corner together with an immediately neighboring noncorner site on one of its two sides. A fully interior point is internal on all three lines and two omissions cannot expose it; an open-side point must be exposed along that side by the other omission. This gives 15+12=27 pairs. The corner colors have population (1,4,1); adjacent omissions have different colors, so exactly six of the 27 pairs omit twice from one color. Altogether:
\[
 12 + 9\cdot6 + 3\cdot27=147,\qquad
 \#(6,8,8)=3\binom42=18,\qquad
 \#(7,7,8)=129.
\]

For completeness the dihedral orbit count also reduces to corners. Let \(Q(x,y)=(-y,x+y)\), \(J(x,y)=(y,x)\), and normalize after each symmetry by subtracting the two coordinate minima. In the (5,6,6), t=0 row the hull stabilizer is \(\{1,Q^3,QJ,Q^4J\}\). The identity fixes all 27 vacancy choices, the half-turn fixes the three opposite-corner pairs, and each reflection fixes three vacancy choices; the mean is 9. In the (5,6,6), |t|=2 row take ℓ=3,r=1: the stabilizer \(\{1,Q^4J\}\) has vacancy fixed counts 6,0 (mean 3). In the (5,5,7), t=0 row the stabilizer \(\{1,Q^3,J,Q^3J\}\) has counts 6,0,0,2 (mean 2). The two full-hull rows count one orbit each. The fixed counts come from acting on the six corners \((\ell,0),(A-1,0),(A-1,B-1-r),(A-1-r,B-1),(0,B-1),(0,\ell)\) and their side-neighbor pairs. Thus 9+3+2+1+1=16, matching the [independent full census](https://github.com/eliottcassidy2000/each-problem/commit/6a382d9674a88f8671e573a823e5a18cca75d32a).

The run functional certifies only the edges assigned to those three fixed parallel classes. On a mixed Moser-direction board the additional families do not preserve that single coordinate hull; there is no unrestricted planar upper bound here. Three archive parallels: [fixed contingency-table repairs](https://github.com/eliottcassidy2000/math/commit/e98a165944d46b20fe975d773947052843726a9a) separate omissions inside a fixed carrier from changing the carrier; [dual Burnside at runner boundary](https://github.com/eliottcassidy2000/math/commit/3181ab5f793a9dc21af31378a759f33e3ff5fed7) separates translated counts from fixed reflected instances; [the three-color theta shore](https://github.com/eliottcassidy2000/math/commit/b6e93fea5e9a84bd19d18d8b0ef8abc4592ef077) keeps named color incidences rather than only the total count.
