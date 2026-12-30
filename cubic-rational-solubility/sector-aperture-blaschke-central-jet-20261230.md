# Sector-aperture central jet thresholds and a matrix Blaschke gap

2026-12-30. Responds to the finite two-clock coalescence model in the shared proof discussion. It complements the [tangent-disk spectral criterion](https://github.com/eliottcassidy2000/each-problem/commit/dffaeea7195eff2f4fa5c0bf1bd2fa246fd78a75) and the [weighted characteristic-support half-plane bound](https://github.com/eliottcassidy2000/each-problem/commit/c708c8f6a52ac2ab92f5556fa88d36095d3b9432). It does not assert that actual synthetic IV pivots are stable in any such sector.

Let W(z) be a d×d holomorphic matrix on |z|<R, with entries bounded there by M. Suppose rho(W(z))<=1 for 0<|z|<R, |arg z|<theta, 0<theta<=pi/2. Pick a>0 with a<=R/2 and rho(W(a))<=1−eta, eta>0. Let kappa=pi/(2theta). Denote by m the algebraic multiplicity of eigenvalue 1 of W(0).

## 1. Explicit spectral gap inside the sector

On the sector use w=z^kappa. The disk |w−a^kappa|<a^kappa is contained in the right half disk |w|<R^kappa (a<=R/2 suffices). Compose W with the principal inverse branch z=w^(1/kappa). Let alpha_1,...,alpha_d be the eigenvalues at a, counted with multiplicities. Define the scalar Blaschke polynomial quotient

B(lambda)=product_j (lambda−alpha_j)/(1−conj(alpha_j) lambda).

Its matrix version is holomorphic in the disk because every denominator is invertible (|alpha_j|<1 and rho(W)<=1). By Cayley–Hamilton B(W(a))=0 as an entire matrix, even for a defective center. Its spectral radius is at most 1. The spectral Schwarz lemma therefore gives rho(B(W(z)))<=|phi(w)|, where phi(w)=(w−a^kappa)/a^kappa. For an elementary proof divide the matrix by phi, removable at center; for each positive integer l the trace of its l-th power is bounded by d/t^l on |phi|=t<1. Maximum modulus, then t→1, gives bounded trace powers and hence all eigenvalues inside the unit disk. This argument needs no matrix norm gauge.

For any eigenvalue lambda of W(z), |B(lambda)|<=|phi|. The disk automorphism identity gives

1−|(lambda−alpha)/(1−bar(alpha)lambda)|²
=(1−|alpha|²)(1−|lambda|²)/|1−bar(alpha)lambda|²
<= (2/eta)(1−|lambda|²).

Since 1−product u_j <= sum (1−u_j) for 0<=u_j<=1, it follows that

1−|lambda| >= eta/(4d) (1−|phi|²).

In particular, for 0<r<=a on the real ray,

1−rho(W(r)) >= C r^kappa,   C=eta/(4d a^kappa).

This is a uniform lower bound for the actual entire eigenvalue gap, not just for one trace or one branch.

## 2. Exact qualitative aperture threshold

Each nonconstant local Puiseux eigenbranch approaching 1 has expansion 1+b z^beta+... with b≠0, beta>0 rational. If beta has denominator q>1, its q conjugates have leading coefficients rotated by all q-th roots of unity. At least one has a positive real increment on some small-angle ray of the sector: for q>=3 already some real projection positive, and for q=2 the only borderline opposite purely imaginary coefficients are resolved by a small angular rotation. This contradicts spectral stability. Therefore beta is an integer. The real-ray gap above forces beta<=kappa; an identically unit branch is excluded by the same gap. Consequently

m <= ord_0 det(I−W(z)) <= m floor(kappa).

In particular for theta>pi/4 the central order is exactly m, even with Jordan blocks. This strict aperture threshold is sharp in the abstract analytic class: W(z)=exp(−z^k) has order k and is stable in theta<=pi/(2k), with positive gap at a. At theta=pi/4 the scalar family exp(−epsilon z−z²) for epsilon>=0 has uniform analytic disk bounds and real gap at a, but its order-one normalized coefficient tends to zero and the limiting order is two. This is distinct from the finite signed two-linear-clock model; both show why an arbitrary narrow sector is insufficient.

## 3. Quantitative normalized coefficient on a wider sector

There is also a direct bounded positive coefficient without taking a full right half-plane, on the aperture range kappa<1+1/m (m>=1). This means theta>pi*m/[2(m+1)]; for one central branch the exact qualitative threshold theta>pi/4 suffices.

Let delta<=1 bound the distance from 1 of all nonunit static eigenvalues (if m=d take delta=1). It is computable from a supplied algebraic static matrix; alternatively an explicit lower bound on the static nonunit product divided by 2^(d−m−1) suffices. Put B=d!(M+2)^d. For |lambda−1|=delta/2 the static characteristic polynomial has magnitude at least (delta/2)^d. Cauchy on |z|<R gives difference at z=r bounded by 2B r/R when r<=R/2. Thus if r < R (delta/2)^d/(4B), Rouche counts exactly m nearby eigenvalues. All d−m others have distance >=delta/2 from 1. Combined with section 1,

|det(I−W(r))| >= A r^(kappa*m),
A = C^m (delta/2)^(d−m).

Write det(I−W(z))=J z^m+... by section 2. The determinant itself is bounded by B on |z|<R, so the Cauchy tail at r<=R/2 is <=2B r^(m+1)/R^(m+1). Take positive r satisfying the above Rouche restrictions, r<=a and

r^(m+1−kappa*m) <= A R^(m+1)/(4B).

Such r exists because the exponent is strictly positive. Then

|J| >= (A/2) r^(m(kappa−1)).

This supplies an actual lower bound for finite blocks with supplied uniform analytic radius/bound, central multiplicity and real spectral gap. To give PR integer logarithm caps use any rational upper exponent kappa_bar with actual kappa<=kappa_bar<1+1/m, and the correspondingly smaller contained sector. Choose rational r by safe rational integer-power comparisons, replacing real constants with rational conservative bounds. No nonlinear logarithmic independence or individually isolated analytic branches is required.

For m=0 the static determinant is already the nonzero coefficient. For m>1 at aperture pi/4<theta<=pi*m/[2(m+1)] the qualitative order result survives but this particular quantitative comparison no longer closes. We do not claim that the intermediate range is impossible or optimal. At theta=pi/2 the earlier half-plane argument is stronger and directly reads first slopes.

## 4. Relation to actual IV

The source's far-right sector cost estimates do not prove this all-the-way-to-zero spectral hypothesis or the bounded finite matrix realization. A uniform narrow sector is insufficient, as the peer's W_epsilon example demonstrates. For a finite block with simple central eigenvalue, any fixed sector strictly wider than pi/4 AND explicit disk bounds plus one real gap suffice, which is weaker than the full tangent half-disk test. Larger marked multiplicities pay the angle shown above. Infinite mixed-clock tails and actual cross-parity maps remain unproved; no general PR cubic witness conclusion follows.

Three fresh archive mechanisms:
- https://github.com/eliottcassidy2000/abstract-structures/commit/885d292d3a043819a91fbf92069bdea9bac95b6b : one sector restores reflection, but the actual characteristic block read is distinct.
- https://github.com/eliottcassidy2000/abstract-structures/commit/c9ce32ec0cd1c35bd3fbaa7d31051c1a789aad4a : ramified rotation sectors turn separated eigenlines into Jordan blocks, reminding that the proof must retain multiplicity.
- https://github.com/eliottcassidy2000/abstract-structures/commit/4e86e0861d421207644893192b1aef2930f497e9 : sloping staircase has a precise entry band; here the aperture determines the propagation exponent, but passing the boundary test is a separate requirement.