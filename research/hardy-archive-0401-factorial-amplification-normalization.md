# Fibonacci amplification is primarily a factorial normalization

Source https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3 . Its numerical amplification A=H/(p F_p) grows super-exponentially; this does not imply a dynamical coherent resonance or a maximality theorem. We extract the actual asymptotic *conditional on the cited regular determinant asymptotic*, as used in https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6 (deduction from Divoux–Wang preprint, not a new independent proof of that theorem).

Let A_T=H(T)/(n∏_{j=1}^m(1+Q_j)), n=2m+1, where Q_j are squared nontrivial adjacency magnitudes paired by conjugacy. H(I_n)/(n!/2^(n-1))→C=cosh(1)/cos(1); for Paley primes H(P_p)/(p!/2^(p-1))→e. The interval product is F_n (Morgan–Voyce); Paley product=((p+5)/4)^m. By Binet and Stirling,
A_I(n) ∼ 2 C sqrt(10π) n^(n−1/2) (2 e φ)^(-n).
Equivalently A_I(n)∼ 2 C sqrt5 (n−1)!/(2φ)^n.
For Paley,
A_P(p) ∼ sqrt(2π) e^(-3/2) p^(p/2) e^(-p).
Indeed the factor (1+5/p)^((p−1)/2)→e^(5/2), while the powers of 2 cancel. Thus both amplification factors grow faster than any fixed exponential, but their leading log scales differ (n log n vs (n/2)log n). The actual Hamilton ratio tends only to C/e≈1.050648, independent of the vastly larger amplification ratio. (Use the exact expression for the constant; finite observed ratios need not match it closely.) This shows why comparing these normalized amplifications cannot establish the causal claim: the normalization itself has radically different growth across origins. At prime p the interval's n!/2^(n−1) factor already gives the factorial scale.

Derivation: A_I∼C(n−1)!2^(1−n) sqrt5 φ^-n and (n−1)!∼sqrt(2π)n^(n−1/2)e^-n. A_P∼e (p−1)!2^(1−p)(4/(p+5))^((p−1)/2)=e(p−1)!/(p+5)^((p−1)/2). There is no free-probability or trace-resonance approximation in this bookkeeping. The dependence on the regular determinant asymptotic is explicit. No uniform finite H coefficient or p29 maximizer is concluded.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114 finite Fredholm logarithms, https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a Fibonacci product vs Hamilton ranking, https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac separate Lucas and Mersenne returns. The earlier exact spectral second-order fiber gap https://github.com/eliottcassidy2000/each-problem/commit/5bcdaf0dc78ddee455cfce9ff456e9a2d4c2160f is a different calculation: it cancels the first finite-size log term but is not itself a second-order H estimate.
