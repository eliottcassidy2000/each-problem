# The multiparameter split-fiber guard is exactly primitive-recursive

This extends the [one-parameter split-port gate](https://github.com/eliottcassidy2000/each-problem/commit/83641be6bd4485a4fc2cab075d4de869b928160c) to arbitrarily many parameters x, following Hadamard's proposed quadratic-discriminant bank. It complements the [generic rank-five theorem](https://github.com/eliottcassidy2000/each-problem/commit/7f005d497c60e0f88760a639eb0cdbe03d83ea4d) and low-rank scalar repair.

Let p(x,u,v)=A(x)u²+B(x)uv+D(x)v²+E(x)u+F(x)v+G(x), where all three quadratic coefficients A,B,D are affine, E,F have degree <=2, and G degree <=3. If D is nonzero, the guard

    exists x,s in Q, with sD(x) !=0 and s²=B(x)²−4A(x)D(x)

is fully PR-decidable in arbitrary parameter dimension. If it holds, produce an affine rational zero of p by the earlier two-square recovery. If it fails, no conclusion about p (except absence of that particular split fiber).

## Marked quadric lemma

Let Q be a rational homogeneous quadratic form on Q^n, L1,...,Lk nonzero linear forms. There is a PR algorithm deciding whether Q contains a rational isotropic vector R with every L_i(R) !=0 and returning such a vector. The number k may be part of the input.

Rationally diagonalize Q into nondegenerate part and radical. By the [Cassels small-zero bound](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8), decide isotropy of the nondegenerate part by bounded integer search.

* If the quotient is anisotropic or zero, the isotropic locus is exactly the radical. Evaluate the product of restrictions of L_i on a rational basis; if any restriction vanishes identically, answer NO. Otherwise a {0,...,k} coordinate grid avoids all forms by polynomial nonvanishing.
* If Q has rank two and isotropic quotient, Q factors as the product of two rational linear forms up to scalar. The rational zero set is a union of two rational hyperplanes. Apply the same restriction/grid test on each separately; this also covers the case one mark kills an entire component.
* If Q has rank >=3 and a nonradical rational isotropic P, write B_Q for its polarized bilinear form. Use the homogeneous quadratic secant map

      R(V)=Q(V)P−2 B_Q(P,V)V.

  It satisfies Q(R(V))=0. For every nonzero L, the polynomial L(R(V)) is nonzero. If L(P)=0, it is the nonzero product −2 B_Q(P,V)L(V). If L(P)≠0 and it vanished identically, Q would be proportional to a product of two linear forms and therefore of rank <=2, contradiction. Hence the product of the k mark polynomials is a nonzero polynomial of total degree <=2k. A grid V∈{0,...,2k}^n contains a nonzero product, by successive ordinary univariate root bounds. This explicitly finds a rational point avoiding all marks.

All cases use only bounded grids and rational operations; even a rank-deficient or reducible quadric cannot cause an false positive.

## Apply the lemma

Homogenize Delta(x)=B²−4AD to a homogeneous quadratic Delta_h(x,z), and use Q=s²−Delta_h(x,z). The three forbidden linear forms are s, z and D_h(x,z). The marked lemma decides whether there is a rational isotropic vector avoiding all three. Divide x,s by z; this yields exactly the desired guard. At the selected x set d=D(x), L=4dE−2BF, K=4dG−F²+L²/(4s²), W=(1−K)/2, U=(1+K)/2; recover u=(U+L/(2s))/s and v=(W−Bu−F)/(2d). Directly 4d p = W²−U²+K =0. If D is identically zero but A is nonzero, swap the two ports; if both vanish, solve the bilinear/linear case directly by bounded grids on the relevant nonzero coefficient.

This provides a general multiparameter *positive* split-fiber guard without CAD, p-adic approximation, elliptic rank or root isolation. Unlike the one-parameter smooth-conic argument, the same formula handles rank-two reducible discriminants and radical-only rational zero sets with no hidden infinity error.

## Rank-two scalar companion check

Independently verified Hadamard's scalar-binary norm secant identity: write an anisotropic binary form after scaling as X²+D Y². For P(u)=p3u³+p2u²+p1u+p0 with p3!=0, put s²=−D and P(s)=A+sB. For j in {1,2,3}, choose

    X(u)=(A+j²+B u)/(2j),
    Y(u)=(B−(A−j²)u/D)/(2j).

Then P−(X²+D Y²) is divisible by u²+D, and the final linear root is

    u=[B²+(A−j²)²/D−4j²p2]/(4j²p3).

Three values of j avoid zero u because the numerator is genuinely quadratic in j². In the nonconstant scalar pencil a=t, if b(0)=0, c(0)≠0, multiplying the completed norm equation by u² and putting t=1/u gives exactly such a cubic, of leading coefficient −c(0). The cubic plus two-square repair is therefore literal, not a local heuristic. Constant scalar quartic-leading norm repair works by matching the top three coefficients in a polynomial vector A u²+B u+C and varying the perpendicular component so the residual linear coefficient is nonzero. If the leading norm vector is isotropic, the form already contains a hyperbolic plane. This supports the separate scalar-pencil branch, but non-scalar pencils whose marked discriminant has no rational split fiber remain genuinely unresolved.
