# S90o: exact near-transitive Cayley spectral budget, ternary boundary and actual Perron scale

Source: [S90o full script and output](https://github.com/eliottcassidy2000/math/commit/11fb0a68acd502aa8038eaeedf61e06007204e81). The user formula g(n)=(n−2+sqrt(n²+4))/2 is the positive root of λ²−(n−2)λ−n, not the metallic mean with constant 1. Indeed g(n)=M_n−1 for the usual metallic M_n=(n+sqrt(n²+4))/2; g(4)=1+sqrt5=2φ, not φ². The archived numerical comparison already marks the claimed interpolation false. Here is a literal spectral law for the physical near-transitive board; no information-theoretic metaphor is needed.

## Exact characteristic polynomial and Perron scale

Let T_n be the increasing transitive order with sole reversed arc n→1, n>=3. Let m=n−2. Its 0/1 adjacency A has characteristic polynomial p_n(λ)=λ^m(λ²+1)−(1+λ)^m. To verify, for λ≠0 the last row gives λ x_n=x_1, rows 2..n−1 give λ x_i=Σ_(j>i)x_j, and row1 gives λ x_1=Σ_(2<=j<=n−1)x_j. Eliminating the m triangular coordinates yields λ²+1=(1+1/λ)^m; determinant elimination with m pivots λ then gives the stated monic polynomial, including algebraic multiplicity by polynomial identity. The constant coefficient is −1 so zero is not a root. The board is strong (contains the directed n-cycle), so the unique positive root is the Perron root ρ_n. Uniqueness also follows because λ²+1 increases and (1+1/λ)^m decreases for λ>0.

The old claimed ordering is reversed on its lower side:
    ρ_n < M_(n−2) < g(n) for every n>=3.

At λ=M_m>m, the right side (1+1/λ)^m<e, whereas λ²+1≥φ²+1>e. Also g(n) has the same linear coefficient but higher positive constant n rather than 1. The actual Perron value is not linear in n.

Put X=m/[2W(m/2)] where W is the positive Lambert inverse, so m=2X log X. For all sufficiently large m,
    X−1/2 < ρ_n < X,
    ρ_n = X−1/2 + 1/[2(1+log X)] + O(1/X).

Proof: let f(λ)=log(λ²+1)−m log(1+1/λ), strictly increasing. f(X)>0 since log(1+1/X)<1/X and log(1+1/X²)>0. At X−1/2, (X−1/2)²+1<X² for X>5/4, while log((X+1/2)/(X−1/2))>1/X, hence f<0. Taylor at X−1/2 gives f=−1/X+O(log X/X²), derivative uniformly on [X−1/2,X] equal to 2(1+log X)/X +O(log X/X²), from f'=2λ/(1+λ²)+m/[λ(1+λ)]. Mean value then yields the stated correction O(1/X). In particular ρ_n asymptotic to n/(2 log n); a weight-n quadratic does not reproduce the actual spectral memory.

## New spectrum theorem: a fixed radial budget with a ternary boundary

Transform every eigenvalue by z=1+1/λ. All n transformed eigenvalues (multiplicity retained) are zeros of
    P_n(z)=z^m(z−1)^2−(z−1)^2−1.
This monic polynomial of degree n is exactly the projective transfer, not an approximation. Since A+A^t=J−I, any normalized eigenvector v satisfies 2Reλ+1=|1^t v|²>=0. Hence |z|>=1: the whole transformed spectrum lies on or outside the unit circle. Its constant coefficient is −2, so

    Π_i |z_i|=2;  Σ_i log |z_i|=log 2.

This is an exact one-bit log-radial budget at EVERY n, while the number of modes grows.

The only possible boundary eigenvalues λ have Reλ=−1/2. For such a root the modulus equation gives |λ²+1|=1. Writing λ=−1/2+iy yields (y²−3/4)^2=0; thus λ is one of the primitive cube roots. Write ζ=exp(2πi/3), then ζ²+1=−ζ and 1+1/ζ=−ζ, of exact order six. It follows that ζ and conjugate occur precisely when m≡1 mod6, i.e. n≡3 mod6. In z-coordinates these are the two primitive sixth roots. They are simple: at z=−ζ, P'_n(z)=(m+2)ζ. No other eigenvalue reaches the tournament boundary. A six-turn seam genuinely arises from a cubic phase inside an exactly one-bit radial budget; it is not the assertion that Bott periodicity is a matrix recurrence.

There is also a complete real-root distinction. For odd m no negative root is possible: on (−1,0) the sides of λ^m(λ²+1)=(λ+1)^m have opposite signs, and on (−∞,−1] the magnitude on the left is strictly greater. For even m the same magnitude test excludes λ<=−1 and there is one negative root on (−1,0), necessarily in (−1/2,0): on (−1/2,0) the left 1+λ² decreases and the right ((1+λ)/(−λ))^m increases from 1 to infinity; on (−1,−1/2] the right is ≤1. Setting λ=−1/2+ε gives log(1+λ²)=log(5/4)+O(ε), while log((1+λ)/(−λ))=4ε+O(ε³); hence ε=log(5/4)/(4m)+O(m^-2). This is a literal parity-dependent low mode.

## Angular equidistribution and limiting eigenvalue law

Newton identities for P_n give Σ_i z_i^j=2 for every integer 1<=j<=n−3, since the top coefficients agree with z^m(z−1)^2 through that degree. Also Σ(|z_i|−1)≤1 by expanding the product above. Let z_max=1+ε denote the maximum modulus. For any root of this modulus, (1+ε)^m≤1+ε^-2 by the transformed polynomial and |z−1|>=ε. Because ε<=1 and log(1+ε)≥ε/2, this gives ε=O(log n/n) (for example ε<=4log m/m eventually). Thus for j<=sqrt n,

    |Σ_i exp(i j arg z_i)| <= 2 + Σ_i (|z_i|^j−1)
                             <= 2+j(1+ε)^(j−1) <= 2+2j

for large n. This gives angular equidistribution by the Weyl criterion and, using the classical Erdős–Turán discrepancy inequality with cutoff floor(sqrt n), O(n^-1/2) discrepancy on circular intervals. The exact radial budget implies all but O_δ(1) roots lie within δ of the unit circle. Away from the single pole z=1 the inverse transformation is continuous. Angular equidistribution controls arbitrarily short excluded arcs, so the empirical eigenvalue measure converges weakly to the pushforward of uniform angle θ under
    λ=(e^(iθ)−1)^−1=−1/2−(i/2)cot(θ/2).

This is the vertical line Reλ=−1/2 with imaginary-coordinate Cauchy density (1/(2π))/(y²+1/4). There is no claim of finite second-moment convergence; a few large outliers carry a disproportionate moment. The boundary roots are present on the exact n≡3 mod6 subsequence only, even while the empirical limit is continuous on that line for both parities.

## Replay and connections

306 exact integer characteristic determinant evaluations (Bareiss algorithm) for n=3..20 and λ=−8..8, plus 198 exact ring tests in Z[ζ] for n=3..200, all agree. The characteristic and spectral assertions are proofs, not numerical root fits.

Three earlier roots: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [near-transitive root chart](https://github.com/eliottcassidy2000/each-problem/commit/584a10e2856d195776365028c480dc903a50778e). The [Hardy trace-clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/323990eb992a462df121973faa52ba12e59ccbfe) identifies lost 2/11-adic period digits in a different cubic companion; the new fixed radial product 2 and primitive-sixth boundary are exact for physical near-transitive tournaments, not that companion. The [Cauchy terminal region and formal odd-cycle fugacity](https://github.com/eliottcassidy2000/each-problem/commit/4c2f20245fc0971f4eb8420040ef22898535e1a7) suggest retaining the projective coordinate before evaluating the scalar. Next: quantify the first off-boundary distance near the two sixth-root angles and distinguish the effects of changing an additional return arc. No RH, Chan–Pak, bott, or Hamilton-extremal conclusion follows.
