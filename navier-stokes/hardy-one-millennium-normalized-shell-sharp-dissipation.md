# ONE–Millennium chapter 5 audit: exact sharp shell dissipation and normalization obstruction

Forwarded Stephanie L. Onweller, *ONE ~ Millennium*, DOI 10.5281/zenodo.25580159, chapter 5 (printed pp.59–70, physical PDF pp.63–74) fully read. Theorems 5.1–5.9 concern the ordinary periodic Navier–Stokes equation on a unimodularly reindexed 3-torus, explicit solutions, energy/enstrophy identities, and restricted small-perturbation classes. Theorem 5.10 concerns a different, coupled two-dimensional sphere-shell system. The latter can be sharpened quite substantially, but it is not arbitrary-data 3D Navier–Stokes.

## 1. Physical norm requires a specified transport between different sphere radii

Let the unit sphere measure be dΩ, R_j∈[a,Rmax], with physical dA_j=R_j² dΩ. Work with mean-zero scalar vorticities omega_j. The isometric coordinate is z_j=R_j omega_j on the unit sphere, so total physical enstrophy Ω=Σ||z_j||²_L²(dΩ). For the radial contact matrix/operator G, the meaningful positive self-adjoint coupling on the physical Hilbert sum is
(G_phys omega)_j = (1/R_j) Σ_i G_ji R_i omega_i.
Equivalently apply G to z; one must not implicitly apply the same matrix to raw, unnormalized angular functions. The normalized physical harmonics are precisely this transport.

The distinction is material. On the first two prime-spine sites take G=[[13,-10],[-10,34]], a positive matrix with eigenvalues 9,38. With radii R1=1,R2=10 and amplitudes x=(10,1) multiplying a single unit L² degree-one angular harmonic, raw unweighted matrix multiplication gives (D=diag(1,100))
x^T D G x = -5400.
There is no advection for this field because streamfunction and vorticity are proportional on each sphere. At ν=ν_s=1 raw coupling gives Ω'(0)=-4(10²+1²)-2(-5400)=10396>0 (Ω(0)=200). This is an exact two-shell counterexample to applying an unweighted Gram positivity statement to a physical weighted norm. It is **not** a counterexample to the source's normalized harmonic interpretation, if that is what is meant in (5.23); the manuscript must specify the identification.

## 2. Exact sharp enstrophy gap, not just the sum of two lower bounds

Use the normalized interpretation on the unit sphere; with V_j=∇^perp(-Δ_unit)^(-1) z_j, the equation is
∂_t z_j +(1/R_j)V_j·∇z_j = (ν/R_j²) Δ_unit z_j − ν_s (Gz)_j.
Angular degree l≥1 has radial dissipation operator
D_l = ν_s G + ν l(l+1) diag(R_j^(-2)).
The nonlinear term cancels in the total L² energy exactly. For finite N, or an infinite positive self-adjoint radial operator on its natural form domain, put λ*=inf spectrum D_1. Then
Ω(t) ≤ Ω(0) exp(-2λ*t).
Indeed D_l≥D_1 for every l≥1; the orthonormal spherical harmonics decompose the quadratic dissipation into those radial forms. The infimum may be evaluated at degree one, not merely bounded by the sum of separate operator floors.

The rate is **sharp** in each finite truncation: let u be a unit eigenvector of D_1 with eigenvalue λ*, Y a normalized real degree-one harmonic. Set z_j(t)=u_j e^(−λ*t)Y. On each sphere the streamfunction is proportional to that same harmonic and its perpendicular gradient is orthogonal to its gradient, so the advection vanishes identically. Hence this is a literal solution with the exact exponential rate. The same construction works at any l and any eigenvector of D_l; if the bottom is only an infimum, approximate Rayleigh vectors rule out any improved uniform exponential rate already by the derivative at zero. For the closed infinite scalar prime Gram G from [the previous bridge theorem](https://github.com/eliottcassidy2000/each-problem/commit/5e4776a616da98207b9dc6b99394d796c1404012), ν_s>0 gives compact resolvent after adding the bounded positive radius diagonal; the bottom is attained. This eigenmode statement only requires the natural Hilbert/form interpretation, not a proof of all nonlinear continuum regularity.

The source separately uses c=inf spectrum G and 2/Rmax², giving λ* ≥ ν_s c + 2ν/Rmax². If ν,ν_s>0 and there is any site with R_j<Rmax, this inequality is strict for the irreducible Jacobi prime spine in finite dimensions (and in the compact-resolvent infinite case). Equality would force a ground eigenvector of G supported only on maximal-radius sites. The positive ground eigenvector of G is nonzero everywhere, by irreducibility and the absolute-value variational argument, so this is impossible.

Exact finite illustration G2, radii 1 and 2, ν=ν_s=1: D1=[[15,-10],[-10,69/2]], with λ*=(99−√3121)/4 ≈10.78352228, greater than the separated floor 9+1/2=9.5. The corresponding degree-one solution attains that exact sharp rate. The real 2×2 radical and weighted counterexample were independently replayed by exact symbolic arithmetic.

## 3. Uniform angular H1 estimate on the normalized shell model

The shell enstrophy cancellation itself is not a blanket infinite-smoothness proof. Here is a further cutoff-independent angular estimate. In a finite radial/angular Galerkin truncation (orthogonal in z, commuting with the angular Laplacian) set Y=Σ||∇z_j||², Z=Σ||Δz_j||². The radial coupling contributes a nonnegative quadratic form because G is positive and commutes with angular derivatives. On the unit sphere standard elliptic and Gagliardo–Nirenberg estimates for mean-zero z give
||∇V_j||_2 ≤ C||z_j||_2,
||∇z_j||_4² ≤ C||∇z_j||_2 ||Δz_j||_2.
Pairing each advection with −Δz_j, integrating by parts, the transport derivative cancels leaving the strain term. Its absolute sum is ≤ C a^(-1) Ω^(1/2) Y^(1/2) Z^(1/2) by Cauchy and sup_j||z_j||≤√Ω. Young with ν/Rmax² Z therefore yields
Y' + (ν/Rmax²) Z ≤ C' Rmax²/(ν a²) Ω Y.
Integrate Ω≤Ω0 e^(−2λ*t) to obtain
Y(t) ≤ Y(0) exp(C'Rmax² Ω0/(2ν a² λ*)).
This is completely independent of shell count and angular cutoff, for uniformly bounded initial normalized angular H1 and positive ν, a. It adds a concrete regularity register beyond the L² estimate. For infinite radial shells one must still specify the G form domain, identification, initial summability and passage to the limit; no claim is made here of radial continuum smoothness along ℓ.

## 4. Where the ordinary 3D problem remains open

- The unimodular matrix (2,3),(3,5) is an exact relabeling of the full integer Fourier lattice, so does not yield a stronger Poincaré constant than the ordinary torus. The single-cell phase law is a reparametrization of an exponential-amplitude Beltrami solution, not a nonlinear stability theorem for arbitrary data.
- The cubic stretching witness and two-wave generation are explicit and are not counterexamples to regularity. The small-data estimate, 2.5-D invariant manifold and small transverse perturbation around large 2.5-D bases are restricted results. A finite simulation or time-integrated enstrophy does not establish uniform sup-time enstrophy for unrestricted 3D data.
- The spherical model has 2D advection on each sphere and a positive radial linear coupling, not the 3D vortex stretching term. A uniform shell bound is not an equivalence to the Clay formulation on R³ or T³. No resolution of the original problem is claimed.

Three archive lenses: [prime integral Green boundary bridge](https://github.com/eliottcassidy2000/each-problem/commit/5e4776a616da98207b9dc6b99394d796c1404012) keeps the actual radial contact vector; [Petersen integral eigenspace gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md) separates a sum of invariant floors from the actual coupled lattice; [marked weighted divisor-image spectrum](https://github.com/eliottcassidy2000/each-problem/commit/cfa31de68fd2a4aeb25ffd9c9b853705f8763c33) distinguishes a physical Gram measure from an unweighted quotient. Hadamard's quadratic invariant Rayleigh upper estimate in the native Yang–Mills shell is the parallel here: the actual contact eigenvector attains a sharp bound, unlike a product of scalar estimates. Next: derive a joint boundary eigenvalue asymptotic for D1 with a nonconstant radius profile.
