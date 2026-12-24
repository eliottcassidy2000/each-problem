# Boundary count is a third independent Pfaffian fluctuation

Use the early limiting partition with disjoint-interval Pfaffian voids F(t)=erfc(t/√a). Write N_L for the boundary count and S_p for the sum of pth powers of basin lengths clipped to [0,L]. At a=1 the bulk covariance matrix of (N_L,S₂,S₃), divided by L, is

    [ 2(3−2√2)/√π       (11−8√2)/√π      8/π−3      ]
    [ (11−8√2)/√π       8(3−2√2)/(3√π)  3/4        ]
    [ 8/π−3             3/4             81/(20√π)  ].

For general a conjugate this matrix by diag(a^(-1/4),a^(3/4),a^(5/4)), meaning multiply on both sides. The 2×2 leading principal minor is in (0.0186,0.0187) and the determinant in (0.00102,0.00103) at a=1 (direct interval substitution of 3.14159265358<π<3.14159265360 and 1.41421356236<√2<1.41421356238). Hence the count retains a nondegenerate direction beyond both powers together. The previous [power submatrix](https://github.com/eliottcassidy2000/each-problem/commit/0e409747a5dcaebc07ca234b35e86f1b1936c255) and [square–count covariance](https://github.com/eliottcassidy2000/each-problem/commit/6a76737d73bdf631a156a6607646daf72e828352) provide four of the six entries.

## Count variance

At a=1, let λ=2/√π. Differentiating the two small-interval void probabilities gives off-diagonal count covariance density F(d)F''(d)−F'(d)² at distance d. The diagonal contributes λL. Thus with g=FF''−F'^2,
    Var(N_L)=λL+2∫_0^L (L−d)g(d) dd.
Integration by parts gives ∫ g=λ−2√2/√π and ∫d g=1/2−2/π. The bulk coefficient is 2(3−2√2)/√π, with a constant correction 4/π−1 and a Gaussian-small remainder.

## Cubic–count covariance

The same void–count calculation used for S₂ applies to S₃=6∫_(x<y)(y−x) 1[no boundary between x and y] dxdy. With t=y−x and K(t,d)=F(t+d)F'(d)−F'(t+d)F(d), its bulk coefficient at a=1 is
    6[−λ∫ t²F(t)dt +2∫∫ tK(t,d)dt dd].
Set x=t+d, y=d, so x≥y. Integration by parts in y for the first summand of K and in x for the second gives
    ∫∫ tK = −∫ xF(x)dx + (∫F)² = −1/4+1/π.
Using ∫t²F=1/(3√π) yields 8/π−3. The finite-window form uses factors (L−t)_+ and (L−t−d)_+ respectively. For its intercept, the same integration by parts gives
    ∫∫ t(t+d)K = −∫ x²F(x)dx +∫_(x≥y)(3x−y)F(x)F(y)dxdy
                      = (13/12−2√2/3)/√π.
For the second equality, ∫_(x≥y) yF(x)F(y)=∫yF(y)G(y)=(−1/6+1/(3√2))/√π, with G(y)=∫_y∞F, while the sum of the x- and y-weighted triangular integrals is 1/(4√π). With ∫t³F=3/16 this gives intercept (8√2−43/4)/√π. Gaussian tails justify both expansions. For a general a the cubic covariance slope is multiplied by a and its intercept by a^(3/2).

## Optional joint limit under the established early mixing hypotheses

For the stationary early model, represent S₂,S₃ as integrals of full width and squared full width at the anchor. Relative to the clipped powers, the error is supported on the two end basins and bounded in L², since anchor widths have Gaussian tails. The unit-bin boundary count has moments of all fixed orders from the bounded Pfaffian factorial densities on bounded windows. Thus the same strong-mixing blocking used for single-power integrals extends by taking arbitrary linear combinations with the bin counts. It gives the joint Gaussian limit of the centered vector divided by √L with the matrix above. This invocation requires the early model's Gaussian-decaying half-line coupling; the covariance calculation itself only needs the two-interval void law. Neither step supplies a growing-physical-window rate.

Archive lenses: [named simplex statistics](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) motivate testing one more observable rather than assuming powers span the fluctuation; [fixed-site versus deleted-card homology](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) separates an actual inclusion statistic from its marginals; [prime-exponent registers](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0) suggest retaining the scaling of each coordinate before comparing matrices. The positive determinant here is an actual leading covariance test, not a claim about integer Collatz orbits.
