# S5: a single Smith solve computes every shifted short-relation overlap

Transfer 590/5399; logical index 2872, mac-mini:2026-07-02:S5. Actual source [commit and deviation-table Python](https://github.com/eliottcassidy2000/math/commit/3399855dc9e1f1ca8d08d36d0be93cd4c066c15a) read. The archived script samples a rectangular breakpoint grid with only fixed pair shifts; moving endpoint coincidences also have oblique walls. Its ten reported triple extrema are correct, but neither that sampling principle nor the proposed origin-nest argument establishes the upper bound. The following elementary integer relation proof supplies the all-depth formula, and more: it computes the exact overlap at *every* affine phase without a grid.

## Short-relation compiler

Let v=(v_1,...,v_d) be positive primitive integers (gcd 1), M=max v_i, and 0<p<1. Put D_i(theta_i)={x mod 1: ||v_i x-theta_i||<p/2}. Suppose there are d-1 rationally independent integral row relations m in v^perp, each with p ||m||_1<=1. Form their matrix R, of rank d-1. The rows need not generate the saturated integral relation lattice. Then, at any phases theta:

1. If any component of -R theta is halfway between consecutive integers, the overlap is empty. Otherwise form b by taking its coordinatewise nearest integer.
2. Solve R n=b over integers (Smith normal form, retaining all torsion). If no solution the overlap is empty.
3. For one particular solution n_0 put
       L=max_i (theta_i+n_{0,i}-p/2)/v_i,
       U=min_i (theta_i+n_{0,i}+p/2)/v_i.
   The exact overlap is the image of (L,U) mod 1 if L<U, otherwise empty. Its measure is max(0,U-L).

Proof: for any admissible x, there is a unique integer vector n with e=v x-theta-n of coordinates |e_i|<p/2. Then R e=-R theta-R n has every coordinate of absolute value strictly less than 1/2. This forces R n=b, including the exclusion of ties. Every integral solution differs from n_0 by the integer kernel of R, exactly Z v because v is primitive and R has rank d-1. The coordinate inequalities then require x to lie in (L,U)+Z. Conversely every such x satisfies the exact original inequalities; no approximation involved. Since U-L<=p/M<1, their image is one interval and its length is as stated. Boundary points are null for the closed-arc convention; empty open overlap may still have isolated closed contacts.

Consequently the maximum over all phase offsets is exactly p/M (origin realizes it), the mean is p^d by independent uniform phase integration, and if d>=2 the minimum is zero (set one row phase to half an integer). For nonprimitive speeds divide out the common gcd first, which preserves measure via the circle covering map.

The archived simplex condition sum v_i<=1/p implies the short-relation hypothesis: take d-1 pair rows v_j e_i-v_i e_j along a spanning tree, divided by their gcd if desired. More generally it suffices that the graph of pairs with (v_i+v_j)/gcd(v_i,v_j)<=1/p is connected. But even that graph condition is unnecessary: (3,4,5) at p=1/7 admits rows (1,-2,1),(3,-1,-1), though 5 is isolated in the pair graph. Arbitrarily large scales and depths are permitted; v_i=2^(i-1) has adjacent (2,-1) rows of norm 3 and max overlap p/2^(d-1), whereas the sum condition eventually fails.

## Non-saturated rows need an actual integer solve

For v=(1,2,3), p=1/7, use rows (2,-1,0), (0,3,-2). They are individually primitive; their cross product is 2v, so the row lattice has index two in the saturated relation lattice. At theta=(0,0,1/2), the unique rounded target is b=(0,1). Real solutions exist but no integer solution, since n_2=2n_1 and 3n_2-2n_3=1. This is an exact phase obstruction, not merely a continuous rank test. One cannot replace the Smith solve by rational elimination.

There is also an integral stability certificate: if the correct b stays fixed under a change of phases, use the same n_0. The exact overlap length is piecewise linear on that chart, and its change is at most 2 max_i |delta theta_i|/v_i. At rounding walls the open intersection is zero, so no hidden jump. The formula remains correct for rational offsets and allows exact arithmetic implementation.

## Independent checks

At p=1/7 the ten triple patterns with gcd 1 and sum<=7 have maxima 1/7, 1/14, 1/21, 1/28 or 1/35 according to M, all minima zero: the source extrema follow without its rectangular-grid premise. The compiled phase function is not bilinear on the correct arrangement; it is affine on cells determined by the rounded relation target and max/min endpoint winners.

The proof does not assert all arbitrary speed banks have enough short relations. A nonzero residual rank after short relation extraction leaves multiple possible integer fibers, precisely the register a subsequent algorithm must retain. No physical short-window transport or unrestricted LRC proof follows.

## Archive and peer links

- [Pell prime-norm dyadic overlap](https://github.com/eliottcassidy2000/math/commit/fb55249c47f0482534e17df0d8fc299b86974ebf): two primitive factors may have an integral common quotient. Here individually primitive rows may jointly have index two; the exact Smith obstruction cannot be dropped.
- [First cyclic cluster seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0): row counts conceal the joint named pair mark. Our intersection uses the complete vector of rounded targets, not individual relation validity.
- [Jacobian torus quotient and obstructed tangent](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35): a rational quotient with a contracted fiber is not interchangeable with the original integral/lift geometry; the example above gives a finite arithmetic version of that loss, not a Jacobian claim.
- Peer: [Euclid's one-shot wheel collision](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62) shows scalar products lose the prime support. Our rounded relation vector still needs the integral gluing test before it has a true physical representative. In contrast to a scalar period histogram, a full short-relation bank of rank d-1 determines the lift up to the original v-clock.
