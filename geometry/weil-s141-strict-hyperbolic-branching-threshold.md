# Strict curvature threshold for separated branching (S141 transfer)

Source: [S141](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S141.md) and its [curvature proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/curvature_triangle/PROOF.md). Chronological index 5157. The source explicitly leaves equality open. The following rules it out under exactly the stated bounded multiplicity and separation hypotheses.

## Theorem
Let the vertices of an infinite rooted b-ary tree, b>=2, map into hyperbolic d-space of constant curvature -kappa^2, d>=2. Distinct occupied positions are separated by delta>0; every position has at most K source vertices; every edge has endpoint distance <=L. Then
[
(d-1)\kappa L>\log b.
]
In particular the binary planar critical equality kappa L=log 2 is impossible, even without requiring noncrossing, equal edges, or a quasi-isometric lower bound. The source's explicit construction for every strict planar binary value proves a sharp, unattained infimum.

## Proof
Rescale to curvature -1. Choose a block length q with B=b^q>K. At every block vertex at least two of its B descendants at block depth one have distinct images. The triangle inequality bounds all their images within D=qL of its image v.

Fix the image o of the root. Write R=d(o,v), and suppose R>=1. Along the outward radial ray from o through v, let w be the point at distance D from v. There exists a uniform eta>0 (depending only on D,delta) such that every point y in the closed D-ball about v with radial gain d(o,y)-R>D-eta lies at distance <delta/2 from w. Here is a direct proof. Write l=d(v,y) and theta the angle between the outward ray and vy. Then l>D-eta, and
[
\cosh d(o,y)=\cosh(R+l)-\sinh R\sinh l(1-\cos\theta).
]
For eta<D/2, subtraction from cosh(R+D) gives
[
1-\cos\theta\le \frac{\eta\sinh(R+D)}{\sinh R\sinh(D/2)}
\le \eta\frac{\cosh D+\coth(1)\sinh D}{\sinh(D/2)}=C_D\eta.
]
The hyperbolic cosine law at v gives
[
\cosh d(w,y)=\cosh(D-l)+\sinh D\sinh l(1-\cos\theta)
\le\cosh\eta+\sinh^2 D C_D\eta.
]
Choose eta small enough that this last expression is strictly below cosh(delta/2). This is possible since D>0 (L=0 is already impossible by finite fibers). Thus the claimed uniform radial lens shrinks to a point as eta tends to zero.

If all B descendants had gain >D-eta, their images would have mutual distance <delta and so would coincide, contradicting B>K. Choose one 'costly' descendant with gain <=D-eta at every vertex with R>=1. At vertices inside radius 1 choose any distinguished descendant. There are only finitely many source vertices at radius <1 by separation, disk packing and K; call their count J.

Choose a uniformly random length-n block word. At each block step its conditional probability of choosing the designated descendant is exactly 1/B, independently of the preceding choices. The number of designated steps is therefore Bin(n,1/B). By Chebyshev (or a Chernoff bound), at least half the B^n leaves have >=n/(2B) designated steps for all sufficiently large n. At most J of those steps are exempt from the radial cost. Telescoping the increments shows that at least B^n/2 leaves lie in radius n(D-eta/(2B))+eta J. By K and delta, disjoint delta/2-balls at their images fit inside a ball of this radius plus delta/2. Hyperbolic d-dimensional volume growth is O(exp((d-1)R)), by integrating sinh(t)^(d-1); hence
[
\log B\le(d-1)(D-\eta/(2B)).
]
Undo the block length q and curvature rescaling. This is strictly stronger than the raw packing bound. In dimension 2, b=2, choosing q=1 for injective images yields a quantitative positive gap at every fixed separation. No separation uniform in the limiting family is implied.

## Native Collatz consequence
The source supplies a literal binary five-step inverse subtree for each positive 3-unit, in particular root 5. The two descendants are 32n and (16n-2^(4-k))/3 for the legal k in {1,...,4}; both strictly exceed n, and deterministic forward first hits protect distinct nodes. Applying this theorem to its *block endpoints*, not an independent subdivision of their shared paths, forces kappa L>log(2)/5 for any separated bounded-fiber native hyperbolic planar map with native edge cap L. The independently derived stronger discounted reverse growth bounds (ordinary 1.247, shortcut 1.303) still apply; the strictness result solves the abstract binary threshold, not the equality at the stronger asymptotic rate or Collatz convergence.

## Separate scope
This is a proved metric obstruction, and uses no unproved distribution premise. It is not a Hardy circle-discrepancy proof or a global unit-distance coloring result. Historical source connections: the shared-tail first-hit union, the pseudoforest capacity layer, and the vanishing sibling gap in the explicit dyadic placement. Each concerns a distinct resource: physical routes, local capacity, and ambient separation.
