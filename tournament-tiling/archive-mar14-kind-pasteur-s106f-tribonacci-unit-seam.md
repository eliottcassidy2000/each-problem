# The Tribonacci fractional seam has two exact unit reads

Source: [March 14 S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866). Let τ be the positive root of T³−T²−T−1 and put u=τ³−6, the fractional part near 2/9. The near equality is not merely decimal coincidence:

    P(u)=0,   P(X)=X³+11X²+29X−7,    P(2/9)=−1/729.

In the basis 1,τ,τ², the new basis 1,u,u² has columns (1,0,0), (−5,1,1), (28,−6,−5), with determinant one. Indeed u=τ²+τ−5, and reducing its square by the recurrence gives u²=28−6τ−5τ². Reducing u³ yields −156+37τ+26τ², so direct substitution gives P(u)=0. The basis identity also gives τ=3−5u−u² and τ²=2+6u+u². Hence the fractional register u preserves the *entire integer lattice* Z[τ], unlike the index-two parity flag of S86.

At the rational read 2/9, multiplying by 9³ leaves exactly −1. Equivalently Norm(9u−2)=1 by the monic polynomial, and this mark is a unit even in Z[u] (the monic characteristic equation for multiplication gives an integral inverse). Since P'(x)=3x²+22x+29, a rational interval 2/9<u<23/100, established by monotonicity and evaluating P at the endpoints, gives the certified narrow bound

    1/[729·P'(23/100)] < u−2/9 < 1/[729·P'(2/9)].

One can refine the endpoints by substitution without changing the integral register. This separates the real closeness from its exact norm certificate; neither follows from the integer part being six.

Roots S86 index-two Fibonacci seam, S100 independent marks, S105c norm-versus-incidence. Gauss S198 distinguishes a full integral register from its reduced orbit; here the basis change proves full register preservation directly, without relying on observation at any finite list of moduli.
