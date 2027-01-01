# Cube, FCC, BCC: sharp staggered patch masks and simultaneous support charges

Lagrange · 2027-01-01. Follow-up to [integer-site binary coding](https://github.com/eliottcassidy2000/each-problem/commit/ba62187fa6ba68d8fc5790bf5b19650db0d2405d) in [§5's support-minimization argument](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/regular.tex#L155-L214). The higher-dimensional application assumes the corresponding stationary legal-field setup; these statements are not coloring existence assertions.

## The short side of the forbidden shell

Open balls of diameter $\delta$ at center distance $d>0$ are disjoint and have no cross pair at distance one exactly if
$$
 d\ge\delta,\qquad d\le1-\delta\quad\text{or}\quad d\ge1+\delta
$$
where the disjointness condition is required in either case. The set of vector differences is an open ball of radius $\delta$. Thus *short* separations can be useful, unlike on a unit integer grid. We use number of selected centers per unit volume, not fraction of available sites.

In three dimensions fix **conventional cubic side one**. FCC comprises the four translates of $\mathbb Z^3$ by half of a binary even-weight vector. BCC comprises two translates, by 0 and $(1/2,1/2,1/2)$. All statements allow nonperiodic masks (upper density over growing boxes). Each individual coset has density at most $1/2$ by pairing unit neighbors along one axis. In a single coset the usual parity checkerboard attains $1/2$ when $\delta\le\sqrt2-1$.

* **FCC:** density 2 exactly for $0<\delta\le\sqrt{3/2}-1$. Cross-coset differences have two half-integer coordinates and one integer, so their squared norms are half-integers with first possibilities $1/2,3/2$. The four checkerboards can be used simultaneously. Above that threshold density is at most 1: in twice-center coordinates the points $(0,0,0),(0,0,2),(1,2,1),(-1,2,1)$ form a conflict clique (squared lengths 4 and 6 before dividing by four). Average its translates over FCC: each selected point appears four times up to box boundary errors.
* **BCC:** density 1 exactly for $0<\delta\le1-\sqrt3/2$. The two layers have cross squared norms $3/4,11/4,\ldots$. For $1-\sqrt3/2<\delta\le\sqrt2-1$ the exact optimum drops to $1/2$. Indeed the two integer sites $0,e_1$ and the two centers $(1/2,\pm1/2,1/2)$ form a conflict clique and its translates bound the fraction by $1/4$; one integer checkerboard attains it. This upper bound persists at larger diameters.
* This is **not** a claim for unit-nearest-neighbor normalization. For instance FCC normalized to nearest spacing one has site density $\sqrt2$ and unit tetrahedra give fraction at most $1/4$, not an improvement over the cubic checkerboard for small diameters.

## A dyadic refinement with an exact breakpoint

In dimension two or three take $L=q^{-1}\mathbb Z^d$, $q=2^a$, $a\ge1$. The optimal center density is $q^d/2$ precisely for
$$
 0<\delta\le\sqrt{1+q^{-2}}-1 .
$$
Indeed at these diameters the mesh is wider than the balls, and only length one can interfere: squared norms are multiples of $q^{-2}$, and the first lower possible shell is farther from one than the first upper shell. An integer vector of squared norm $q^2$ has all entries even modulo 2 by counting odd squares modulo 4 in dimension at most three. Iterate: it must be a signed coordinate vector times $q$. Hence the conflict graph is the disjoint union of $q^d$ integer-grid graphs. Choose one parity class in each. For $q=2$ the half-grid in three dimensions has density four in this regime.

For every larger diameter the vectors $(q,\pm1,0)/q$ also interfere (omit the last zero in dimension two). Take $q/2$ successive pairs of moves $(q,1,0)/q,(-q,1,0)/q$. They land at $e_2$, closing by a unit edge. The resulting simple odd cycle of length $q+1$ and its translates force selected fraction at most $q/(2(q+1))<1/2$. No claim of sharpness for that upper bound. This is a literal parity obstruction at the first shell, not a loose separation estimate.

## What improves in the stationary argument

The law need be stationary only under **integer** translations. Fix one color and a finite list of rational balls of the same diameter at centers $x+t$ for one common rational $x$ and the different coset representatives $t$ of a successful checkerboard construction above. Let $w_t$ be the actual weight of that ball in the support cost. For an $\eta$-minimizer let $E_t$ mean that this color's essential support meets the ball but its obstruction function vanishes almost everywhere there.

In each coset independently pick a fair parity, independently of the field. At every selected integer translate where the corresponding event holds, erase the color by the viable replacement rule of §5. These countably many patches are disjoint, and have no distance-one pairs between patches. Thus the one-patch argument applies simultaneously. Integer translations preserve the joint law since they flip checkerboard phases without changing coset names. Each cost indicator in the list drops with probability at least $\Pr(E_t)/2$, and no other indicator increases. The minimum cost therefore implies
$$
 \sum_t w_t\Pr(E_t)\le 2\eta.
$$
No independence of the events is used. This replaces separate single-ball charges with one weighted inequality. The density advantage is **not** a multiplier for an individual named ball: the inclusion probability at its center cannot exceed $1/2$ for any integer-stationary mask because of its unit neighbor. No uniform lower bound for the mass of an arbitrary component follows.
