# Three exact boundary certificates: the cubic cover, the Mondrian fold, and the Moore seam

These are related local-to-global tests, not reductions between conjectures. In particular, the three-variable counterexample in the [pinned Thompson derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md) does not settle the complex *two-variable* Jacobian conjecture. Its first actual dimension transition 3→5 is a BCW stabilization by two identity coordinates and two determinant-one triangular automorphisms. It transports an already existing collision, rather than creating one. The 24-variable homogeneous witness is a later step, not an example on a plane or a claim of minimal dimension.

## 1. A projective boundary, including the infinite root

Use the original target names a,b,c and r=1+xy. Its displayed formulas give
```
br−3ax=ry,       ax³+cr³=xr(r+1).
```
The map (x,y,z)↦(a,b,c,[x:r]) identifies the domain with the simple-root locus of the projective binary cubic
```
C(T,U)=2aT³−bT²U+2TU²−cU³.
```
Here are inverse charts, valid over any field of characteristic not two.

* On U≠0 put t=T/U and P(t)=C(t,1). Given P(t)=0 and P'(t)≠0, set r=2/P'(t), x=tr, y=b−3at, and solve z=(a−y²r(4+3xy))/r³. The derivative identity forces r=1+xy; the two displayed equations give the target back. Conversely the two equations give P(t)=0 and P'(t)=2/r.
* On T≠0 put u=U/T and Q(u)=C(1,u). Set x=−2/Q'(u), y=u−1/x, and z=(2x−3x²y−c)/x³. On the overlap Q'(u)=−uP'(1/u) along the root locus, giving the same inverse. The identity extends to u=0 (alternatively there a=0, b≠0, and x=2/b, y=−b/2). An infinite root is therefore a legitimate source point exactly when it is simple; it must not be discarded just because t is infinite.

Thus a missing sheet is a repeated projective root, not a failure of the nonzero Jacobian in the source. Over C the zero-fiber locus consists exactly of triple-root cubics, equivalently b²=12a and 3bc=4. The fiber-size and Jelonek results were already in [THM-4621](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4621-thm1300-coordinate-pair-fibrations-are-rational-functions-minus-critical-points.md); the point of this comparison is the single two-chart boundary rule including infinity. Direct finite-field counting checked 15,795 target fibers at p=3,5,7,11,13,17,19 against this projective rule.

## 2. A different discriminant for the Mondrian affine family

Use the published [24-piece coordinates](https://github.com/FreemanSlaughter/perfect-mondrian/blob/main/construction/rectangular24_coordinates.csv). Divide all vertical dimensions by two to restore the primitive layout. Denote tile widths w_i, common area A=4,435,200, and heights A/w_i. A positive horizontal-to-vertical scaling ratio s makes the side sum S_i(s)=s w_i+A/w_i, after removing common vertical scale. All tile areas are sA, so the unordered shape is determined by this side sum. Distinct i,j have
```
S_i−S_j=(w_i−w_j)(s−A/(w_i w_j)).
```
Square tiles are exactly the diagonal case s=A/w_i². Thus the full bad set for this fixed pattern is {A/(w_i w_j):i≤j}, and the collision multiplicities are explicitly retained by the named pairs. Equivalently s w+A/w folds widths by the involution w↦A/(s w); each bad parameter hits a fold pair or a fixed point. This is exact for positive rational anisotropy, whether or not a chosen representative has integral dimensions. Positive integral axis scales recover admissible integer layouts.

The 300 indexed pairs in the certificate collapse to 262 distinct bad ratios: 228 occur once, 30 twice, 4 three times. At s=1 the only two collapses are pairs (1,11) and (2,18), and s=1/2 avoids all bad ratios. Thus vertical doubling repairs the primitive 24-piece layout; no conclusion about exclusion through 23 is needed for this calculation. Those lower bounds use the separately documented upstream graph search.

## 3. The exact cubic Moore closure uses permutation parity instead

A cubic girth-five graph of order ten saturates its radius-two ball: one root, three neighbors, six leaves in three sibling pairs. Each leaf must add two residual edges, one to each other pair: two edges to the same foreign pair would close a four-cycle with that pair's parent. So the three residual interfaces are perfect matchings of two sites. Transport around the three interfaces is a permutation of two sites. Identity yields two triangles; the transposition yields a six-cycle and the Petersen completion. Changing labels on each pair conjugates the return, so up to relabeling precisely this nontrivial return works. The degree-two radius-two saturation is simply C₅. An unrestricted rooted ternary arithmetic tree is neither of these finite balls.

The common useful method is to retain boundary addresses before asking whether a finite certificate survives gluing. The obstructions are genuinely different: lack of a simple projective root, an affine reflection identifying unordered side lengths, and the wrong permutation around a graph seam. In particular there is no justified implication from the Petersen closure or the 24-tile pattern to a planar Keller map.

Archive links: [Berggren's 27-word address fold](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/berggren_27_catalan_petersen_closure_20261208/README.md) distinguishes rooted words from completed geometry; [the archive's punctured-line Jacobian fibrations](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4621-thm1300-coordinate-pair-fibrations-are-rational-functions-minus-critical-points.md) already separate forbidden critical roots from genuine preimages; [Pollock's binary-cubic intercept collisions](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/riemann_pollock_binary_cubic_collision_completion_35_24_20261211.md) keep both parameters at a collision instead of treating equal output as equal realization.
