# Fano renewal cubic: the 21 exact flag saddles in the bistability window

Source actually read: [archived Fano renewal global-line optimizer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md). Peer [Fermat's local bistability theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798891353149669) identifies line and singleton strict maxima for 3/2<B/A<3. We give a new exact index-one positive-direction saddle orbit for that entire interval. This is a finite cubic theorem, not a global stationary classification, and the actual archived renewal ratio >6.6 is outside this window.

Let F=A Σ_{v≠0} x_v³+B Σ_{Fano L}∏_{v∈L}x_v with A,B>0 on the unit zero-sum sphere of seven variables. Set t=B/A. For an incident point-line flag (p,L), consider coordinates a at p, b at the other two points of L, and c at the four outside points.

## 1. Exact flag circle and intermediate branch
The fixed space of the flag stabilizer has these three orbits; restriction to the zero-sum unit sphere is a circle. Write
    a=d+2e, b=d−e, c=−3d/4,
    d=4X/√84, e=Y/√6, X²+Y²=1.
The coordinate cubic is (X³+12XY²)/√84+Y³/√6. The line sum is ab²+(2a+4b)c²=ab²−8c³, since the six other lines each use one L point and two outside points. Thus √84 F/A on the flag circle equals
    α X³+β X Y²+γ Y³,
    α=1+10t/3, β=12−2t, γ=√14(1+t/3).

Put X=cos θ,Y=sin θ. The derivative is
    Y[(2β−3α)X²+3γXY−βY²].
For X>0 the two nonzero-slope roots are exactly
    z_singleton=Y/X=√14/2,
    z_saddle=√14(2t−3)/(12−2t).
The line max is z=0. Throughout 3/2<t<3 the intermediate z lies strictly between 0 and z_singleton. For small positive z derivative is negative, it becomes positive after z_saddle and negative after z_singleton. The intermediate critical point is a strict minimum along the flag circle, with positive nonzero tangent second derivative. At t→3/2 it merges with the line profile; at t→3 it merges with the singleton.

The cubic is invariant under GL(3,2). Its constrained gradient at a fixed flag vector is itself fixed by the flag stabilizer, so vanishing on the fixed tangent line makes it vanish on the full tangent space. Hence this is a genuine stationary point, not merely a restricted path optimum.

The explicit unnormalized profile uses
    d=4(6−t), e=7(2t−3), a=d+2e, b=d−e, c=−3d/4,
then normalize. Here e/d<7/4, so a>b>c. The distinct profile recovers its unique p and L, giving 7×3=21 distinct saddles.

## 2. Exact full tangent Hessian signature
At the normalized critical profile the multiplier λ in ∇F=λx+μ1 is
    λ=3A(a+b)−Bb=(6A−B)d+(3A+B)e.
Indeed subtract the gradient at either of the two b points from the gradient at p. The line derivative contributions differ by B(b²−ab).

Decompose the tangent space orthogonally as the flag tangent line, the difference of the two b coordinates, and the three-dimensional outside-zero-sum space. Cross blocks vanish because outside mixing to a/b points has constant coefficient Bc, and the b-split is antisymmetric. The first tangent mode has positive curvature by the derivative above. The b-split eigenvalue of Hess(F)−λI is
    (3A+B)(b−a)<0.
The four outside points are an affine coset of the line's 2D subspace. Its three pair matchings use line weights a,b,b. On the outside-zero-sum space their weighted adjacency eigenvalues are a−2b, −a, −a (the three nontrivial characters of C2²). Therefore the remaining constrained eigenvalues are
    6Ac+B(a−2b)−λ = −(21/2)A d+3(B−A)e,
    6Ac−Ba−λ = −(21/2)A d−3(A+B)e   [multiplicity two].
Both are strictly negative in the open window, since (t−1)e/d<2·7/4. Thus every one of the 21 flag saddles has exactly **one positive and four negative** tangent eigenvalues, no zero modes. This orbit supplies a literal transition barrier on each incident line/singleton arc; we do not assert it is the global mountain-pass level across the entire sphere.

## Replay
For each integer 1≤A≤80, 3A/2<B<3A integral, take d=4(6A−B), e=7(2B−3A). Enumerate the seven XOR triples [1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]. All 4,800 exact BigInt tests verify ∇F−λx constant, a>b>c, the three displayed transverse signs, and positive Hessian quadratic form on the integer flag tangent (4(b−c),2(c−a),2(c−a),a−b,a−b,a−b,a−b). Homogeneous scaling makes this exact without radicals. The proof covers all real positive ratios in the interval, not only those checked.

Fresh archive connections: [Fano/non-Fano common integral register](https://github.com/eliottcassidy2000/math/commit/2b87bcca1ea4b00ed8e521de00133153f2043bb5), [Golay star/Pasch/Fano classification](https://github.com/eliottcassidy2000/math/commit/3947bf6e72ac22135d59db57db872c2337755563), [fixed pooling menus](https://github.com/eliottcassidy2000/math/commit/d54729fd335b37bc2914cec7dbd304c50e14aa64). All three preserve a named incidence rather than merely its mass. The outside matching Fourier block is the same marked affine-plane principle; it does not identify the renewal cubic with an arbitrary tournament statistic.
