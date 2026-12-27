# Exact joint harmonic-limit / diamond-density region for regular pure tournament graphons

For a pure regular skew tournament graphon K, let N_K(x) count its singular values at least x with multiplicity. Suppose L=lim_(x↓0) x N_K(x) exists and is finite. Let δ be the probability that four independent samples induce a diamond. The exact joint range is

    { (2/π, δ) : 0 ≤ δ < 1/4 }
      union
    { (L, δ) : L > 2/π and 0 < δ < 1/4 }.

In particular equality at the universal harmonic endpoint is *not* equality in the finite-scale Pfaffian comparison or the fractional Schatten minimum. Even arbitrarily high diamond density below one quarter is compatible with that endpoint. This is a statement for pure regular graphons, not a characterization within the narrower equal-child-mass tree subclass.

## Necessary conditions and the fourth moment

Write E_4=∑_j σ_j^4. In the [Pfaffian determinant expansion](https://github.com/eliottcassidy2000/math/blob/915e266fde715d4a0d5c12c58f327c0e1cb5dbf4/research/graphon-schatten-minimum-diamond-equality.md) the t² coefficient is 1/2 and the t⁴ coefficient is (1+8δ)/24. The coefficient of t⁴ in log det₂(I+tK) is therefore (4δ−1)/12. Using the paired singular values it is also −E_4/4. Thus

    δ = 1/4 − (3/4) E_4.

The Hilbert–Schmidt norm of a pure tournament kernel is one, so E_4>0. The fourth-moment identity gives δ<1/4. At δ=0, the pivot-switch / regularity theorem in the same source forces the balanced carousel, with L=2/π. To see the universal lower bound L≥2/π directly from that source, apply the Schatten lower bound and let p↓1: layer-cake gives (p−1)∑σ^p→L, since (p−1)x^(p−2) dx concentrates at zero and xN_K(x) is bounded when its limit is finite. Multiplying the comparison 2(2/π)^p(1−2^−p)ζ(p) by p−1 gives 2/π.

## A gluing move that keeps the harmonic limit

Take any two pure graphons K_0,K_1 and give them disjoint masses 1−w,w. Orient all cross arcs from the first block to the second. Its operator is the direct sum of the two mass-scaled operators plus an operator of rank at most two (the cross arcs act only on the two block integrals). A rank-r perturbation changes a nonzero-threshold singular count by at most r, by singular-value min-max on the kernel of the perturbation, in both directions. Thus the harmonic limit of the joined graphon is the mass-weighted mean of the two old limits.

The resulting graphon need not be regular. Lift to the product with an independent fair sign ε and multiply each entry by ε_x ε_y. Averaging the second sign makes every row integral zero. On the lifted space multiplication by ε is a unitary operator, so this switch retains the nonzero spectrum (pullback only added zero modes). It also preserves each sampled diamond indicator, since the four-point Pfaffian changes only by a product of signs, and diamonds are precisely squared Pfaffian 9. The diamond density of the join is continuous in w: sum over its 16 four-point block assignments with their polynomial probabilities, and then apply this invariant regularization. Therefore with two entrances having the same L, *every* diamond density between theirs is attained at that unchanged L.

## Hit both ends of the density range at fixed L

There is a pure regular base with every L≥2/π: take the carousel at the endpoint and the [bounded-founder palette](https://github.com/eliottcassidy2000/math/blob/c73e04183ae2f7ff333fae63c8be7dd3b924202d/research/harmonic-tournament-tree-constant-palette-sharp.md) above it.

**High densities at fixed L.** At the root use an arbitrarily large regular Paley tournament of order b=3^(2j+1), replace every vertex by the same regular base with constant L, and give each block mass 1/b. The cross part has finite rank, so the direct sum of the scaled bases still has harmonic limit L. Regularity of the base makes the block-constant and within-block zero-mean subspaces orthogonal reducing subspaces. The normalized Paley skew Gram has one zero and b−1 singular values 1/sqrt(b). Hence the new E_4 is (b−1)/b² + b^(−3) E_4(base), which tends to zero and yields δ→1/4 from below.

**Low densities at fixed L.** At L=2/π use the carousel with δ=0. For L>2/π, choose a base with arbitrarily large finite constant L_hi>L, and join the carousel to it with weight w=(L−2/π)/(L_hi−2/π), then regularize by the fair-sign lift. The harmonic limit is L. A diamond requires at least one of the four points in the small block, since a carousel sample cannot be a diamond; its probability is at most 4w. Thus δ can be made arbitrarily small at any fixed L above the endpoint, but cannot equal zero there.

Finally interpolate between a low and high example at the same prescribed L by the gluing move. Continuity proves every interior value is attained, with the only attainable boundary on the diamond axis given by the carousel.

## Checked archive connections

* [Rare fair-strip switch mass](https://github.com/eliottcassidy2000/math/commit/e2e7b196986bfc1c1ccb90f2250ab7deb8d579e8) distinguishes a rare switch from the baseline observable. Here the rare high-constant block moves the harmonic limit an order-one amount while the probability of seeing its local effect in a four-sample is small.
* [Pollock unit-diamond hinge](https://github.com/eliottcassidy2000/math/commit/64f9dae7101e73f9da8449e5d0b4972557896ab) is a different diamond statistic where a literal closure constraint matters. Here the Pfaffian specifies precisely which sampled diamond must be preserved by the fair-switch lift.
* [Projection defect gradients](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) distinguishes two observers that track different changes of the same carrier. This construction gives their analogue as an exact joint attainable region rather than inference of one coordinate from the other.
