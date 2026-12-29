# The discriminant is the exact nonproper boundary on a nonzero slice

In [the programmed Keller family](https://github.com/eliottcassidy2000/each-problem/commit/8c3242de4f6052d0b62d567b79ca35c5fe0e3519), fix a nonzero c and suppose f(U)=cU³−2U²+Q(cU,c) has degree d≥2. Work over C. In the chart (u,w), the map is
     
    b=2w−f′(u),   a=wu+(f(u)−uf′(u))/2,   w≠0.
     
Allow w=0 temporarily. This completion is finite of degree d: its coordinate ring is exactly C[a,b,u]/(f(u)+bu−2a), with w=(f′(u)+b)/2. Divide by the constant leading coefficient to obtain the monic degree-d presentation over C[a,b]. The support of the branch divisor is the discriminant curve, parametrized by
     
    (a,b)=((f(u)−uf′(u))/2, −f′(u)).
     
Indeed the determinant in the (u,w) chart is 2w, so the critical locus of the completion is exactly the deleted line. Restricting to w≠0 gives the original slice. Outside its discriminant it is a finite étale d-sheeted cover. On the discriminant the fiber is exactly the set of simple roots, not the set of all distinct roots.

The discriminant curve is exactly the set of limiting outputs of sequences escaping the ORIGINAL slice coordinates. To see necessity, near a finite target the roots u stay bounded by the monic presentation, and w=(f′(u)+b)/2 is also bounded. If w stays away from zero then x=1/w, y=u−w, and z=(2−3xy−cw)/x² stay bounded. Thus an escaping subsequence requires w→0, and its target lies on the displayed curve. Conversely fixing u and letting w→0 gives such an escape since x=1/w. For a twofold root with f″≠0, the missing sheet pair has the standard square-root local monodromy, by the double zero and nonzero second derivative. Higher root multiplicities are allowed; they refer to the finite completion, not critical points on the original Keller slice.

In particular the three-to-five repair has a finite degree-five completion on its quintic slice, with the entire missing locus explicitly marked. This property is more informative than knowing one five-point fiber. It makes no assertion about the planar complex conjecture: the original slice is G_m×A¹, not A².
