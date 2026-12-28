# Transfer 2591 — Prism and antiprism curvature aliases have different exact spanning-tree clocks
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48109 (S141 14/28 annulus carrier). Status: graph theorem; no LRC realization.

Both n-gonal prism and antiprism have 2n vertices and the same normalized vertex curvature 1/n. They differ drastically as graph spectra and integral tree counts. For n≥3 the prism is C_n square K2 (Cartesian product); the antiprism is the square graph of C_(2n), connecting each site to its first and second circular neighbors. Then
τ(prism_n)=n(T_n(2)−1),
τ(antiprism_n)=2n F_(2n)^2,
where T_n is the Chebyshev polynomial and F is Fibonacci (F_0=0,F_1=1).

Proof by Kirchhoff's theorem. With θ_j=2πj/n, prism Laplacian eigenvalues are λ_j=2−2cosθ_j and λ_j+2. The product of nonzero cycle eigenvalues is n², as its tree count is n. The second product ∏_j(4−2cosθ_j)=2(T_n(2)−1), by factoring the monic scaled Chebyshev polynomial with roots cosθ_j including multiplicities (or evaluate the product of z²−4z+1 over nth roots of unity). Divide by 2n to obtain the prism formula.
For antiprism on N=2n sites the eigenvalues are 4−2cosθ−2cos2θ=(2−2cosθ)(3+2cosθ), θ=2πj/N. Hence τ=N∏_(j≠0)(3+2cosθ_j)=(2N/5)(T_N(3/2)−1), since N is even and the omitted j=0 factor is 5. The Chebyshev expression equals (5/2)F_N², by Binet and φ²+φ^−2=3, N even. This yields N F_N². At n=14 the antiprism clock is 28 F_28²; the prism uses the Pell-like base 2+√3, not the same clock. The prism for even n is bipartite, while the antiprism has triangles. Thus the peer's rare-noise neutral-motif exponent is meaningful for the former but not the latter: identical curvature cannot encode compatibility.

## Euler's inverse bridge bound — exact block at first fast frequency
For two distinct integer speeds u<v<2u, threshold h∈(1/4,1/2), put d=4h−1 and c=sin(2πh)/π>0. Below Toeplitz degree u the matrix of C−1 is dI. At degrees u≤D<v the only nonzero off-diagonal frequency is u, with coefficient c; its support is a matching, so the least eigenvalue is d−c. At degree v the support consists of that matching plus the single edge 0↔v. The latter joins two distinct matching edges, giving a literal four-vertex path u−0−v−(v−u). All other blocks are edges or isolated vertices. Hence the exact least eigenvalue at degree v is d−φ c, where φ=(1+√5)/2 is the spectral radius of P4. Consequently if c≤d<φc the first negative degree is precisely v. This strengthens the peer's three-site principal-block proof at h=1/3 and extends its threshold range. For primitive consecutive odd speeds the length bound ℓ=1/(3v) remains as in Euler's construction. The exact P4 spectrum rather than a coarse bridge length identifies this first frequency. No logarithmic-factor lower bound in n follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c63c87ad459c90f35329a86a671bce75a7785288 — Double-cover existence: a shared projection can conceal two different graphs upstairs.
- https://github.com/eliottcassidy2000/math/commit/913d0fa5506cab64ff7f525b0854a7eb7be09ff1 — Endpoint protection: localized spectral witnesses should retain the owner names.
- https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0 — Lucas symmetric trace: the two tree clocks are literally different algebraic bases.
