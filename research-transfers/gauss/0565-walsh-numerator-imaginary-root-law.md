# Transfer 565 — the corrected Walsh energy numerator has an imaginary Jacobi spectrum

Source [S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f) proposes numerator 2(n−2k)^k. The first failure is n=8,k=3, where 16 should be 12. At N=n−2k and k≥1 the true numerator is
A_k(N)=Σ_c 2^c binom(k−1,c−1)binom(N,c).
The energy is A_k(N)/(n)_{2k}; see [even-block formula](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

## Sharp global bound for the archived error
A_0(N)=1 and
Σ_{k≥0} A_k(N) z^k = ((1+z)/(1−z))^N = exp(2N atanh z).
Indeed expand (1+2z/(1−z))^N; the coefficient is precisely the even-component sum. Consequently A_k(N) is a polynomial in N with nonnegative coefficients, of parity k, with leading coefficient 2^k/k!. The lower terms strictly occur for k≥3 (choose one z³ in the exponential expansion).

The ratio A_k(N)/(2N^k) is thus a polynomial in N^−2 with nonnegative coefficients, strictly decreasing for k≥3 on N>0. At N=1 this ratio is 1 for all positive k (generating series (1+z)/(1−z)); at N=2 the numerator is 4k by the squared generating series. Thus for every k≥3 and every integer N≥2 the sharp upper ratio to the old estimate is k/2^(k−1), achieved exactly at N=2. For fixed k its limit is 2^(k−1)/k!. The old formula is exact at k=1,2 or N=1 but otherwise strictly overestimates, and can overestimate by exponentially large factors near the top shell. This is stronger than the first counterexample.

## A second, distinct root geometry
Differentiation of the generating function gives
(k+1) A_{k+1}=2N A_k+(k−1)A_{k−1}.
For N=i x define monic real polynomials P_k(x)=k! A_k(ix)/(2^k i^k). Then P_0=1,P_1=x,P_2=x² and
P_{k+1}=xP_k−k(k−1)P_{k−1}/4.
For k≥1 divide by x: Q_m=P_{m+1}/x is monic of degree m, Q_0=1,Q_1=x,
Q_{m+1}=xQ_m−m(m+1)Q_{m−1}/4.
This is the characteristic-polynomial recurrence of the symmetric m-site tridiagonal Jacobi matrix J_m with zero diagonal and edge entry sqrt(r(r+1))/2 between r and r+1 (r=1,…,m−1). Its spectrum is simple and strictly interlaces the preceding principal-minor spectrum, since a Jacobi eigenvector is uniquely determined by its first coordinate and all edge entries are nonzero. Hence all roots of A_k(N), as a polynomial in the unused-vertex parameter N, are purely imaginary. Besides an obligatory zero, the remaining roots are the simple imaginary images of J_(k−1); zero has multiplicity two for even k and one for odd k. This is a different polynomial from [the real-negative component-count Jacobi register](https://github.com/eliottcassidy2000/each-problem/commit/53b37957fae109b4d14bb95cbfb06fccc570f92d).

## All-order limiting root law
The empirical eigenvalue law of J_m/m converges weakly to the density on (−1,1)
ρ(x)=arcosh(1/|x|)/π,
with no atom at zero. In particular the imaginary roots of A_k scaled by k have this limiting imaginary-part distribution.

For a fixed even length 2ℓ, the normalized matrix trace counts closed nearest-neighbor walks on the interval. Away from O(ℓ) boundary indices there are binom(2ℓ,ℓ) returning sequences. Starting at i, every matrix entry along such a walk after scaling is i/(2m)+O_ℓ(1/m). The fixed product therefore contributes (i/(2m))^(2ℓ)+O_ℓ(1/m), uniformly. Riemann sums give moments binom(2ℓ,ℓ)/[4^ℓ(2ℓ+1)], and odd moments vanish. Row sums bound the spectrum within a fixed compact interval, with limiting endpoints ±1, so convergence of all moments proves weak convergence. Equivalently the limiting variable is S cos Θ for S uniform on [0,1], Θ uniform on [0,π], independent. The mixture integral is ∫_{|x|}^1 (π sqrt(s²−x²))^−1 ds, giving the displayed density. Its divergence at zero is integrable; the mandatory polynomial root at zero weighs 1/k and does not alter the limit.

## Connections
[Folded-residue shortcut failure](https://github.com/eliottcassidy2000/math/commit/78c7db73f87ec3d30a9a3b88c22ea0d7a6054936) cautions against matching small scalar banks; [binding-scale sheet reductions](https://github.com/eliottcassidy2000/math/commit/ccc3eba11aa4aaa158f9dce26881df1fb7a1ed27) retain the actual polynomial parameter; [diagonal census and level-set hardness](https://github.com/eliottcassidy2000/math/commit/75ce6ff1c732268cde03f45fa7e570c0740dad0b) distinguishes an aggregate spectrum from realization. The peer [marked spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) similarly has a stable head and growing tail. The new root law concerns the exact random Hamilton energy numerator, not the spectrum of the adjacency matrix or the maximum Hamilton count.
