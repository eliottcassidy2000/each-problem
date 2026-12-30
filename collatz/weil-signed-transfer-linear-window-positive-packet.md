# Linear-window signed Fourier nondecay for positive probability initial data

This strengthens [the logarithmic-window unit-packet intertwiner](https://github.com/eliottcassidy2000/each-problem/commit/3747eec18c95732f9a5b67074c8929369706bd86), and the peer's independent geometric-halving packet with o(sqrt(n)) further transfers. Keep the exact signed operator B_s=(1/2)(P_s−I/2)^(-1)H_s with twist one, as in [the two-phase energy fence](https://github.com/eliottcassidy2000/each-problem/commit/0d8ed3169b40d7736238d16fc3e9dba7236dbfba). Physical energy is the sum of squared primitive-frequency coefficients, without division by the number of frequencies.

**Theorem.** Fix any c<log_2(3)/2. At every sufficiently large n there is an initial *probability measure* on Z/3^n whose Fourier slice on units f_n satisfies, uniformly over 0≤s≤cn,
    ||B_(n+s)...B_(n+1)f_n||² / ||f_n||²
         ≥ 1 − 2s/(n log_2 3) − o(1).
For example s=floor(n/2) leaves asymptotic energy fraction at least 1−1/log_2 3≈.369. These are engineered high-depth probability initial data, NOT the fixed Syracuse law started at the true initial level. Moreover, starting the estimate one transfer later gives inputs in a genuine predecessor image, still from positive probability laws, and a lower ratio bounded away from zero over a linear window. Thus neither positivity nor arbitrarily many consecutive exact signed transfers guarantees uniform exponential physical-energy decay across all starting data.

## A positive initial packet
Let M=3^n, L=floor(log_2 M−3 log_2 n), A={2^j:0≤j≤L}. For n large ±A are disjoint units mod M, and 2^L/M≤n^(−3). Specify Fourier coefficients equal to η on ±A, zero at every other nonzero frequency, one at zero, with η=1/(4(L+1)). The inverse Fourier transform is real and pointwise at least 1/(2M), since the total modulus of the nonzero coefficients is 1/2. Thus the initial law is a probability measure. Its primitive slice has energy 2(L+1)η² and supremum η.

For any probability law on Z/3^(d−1), the actual recursive affine random update
    X_new=(3 X_old−1)2^(−k) mod3^d,  P(k)=2^(−k), k≥1,
uses a well-defined lift because 3 cancels its ambiguity. Its Fourier slice on units is precisely B_d f=Σ_{k≥1}2^(−k)P_d^(−k)H_d f. Thus every subsequent signed iterate used here comes from an actual positive law. The minus additive sign matches the stated H convention; reversing Fourier signs would conjugate the proof. This is not an assertion that the engineered initial law is the law from the prescribed Syracuse initial seed.

## Keep the small ordinary powers, rather than sum all sheet errors
For terminal frequency u=±2^i, 0≤i≤L, expand s genuine signed transfers into independent geometric choices k_1,...,k_s. Put K=Σk_j. On the event K≤i every intermediate inverse of two is ordinary integer halving of the small signed power, and the end frequency remains in ±A. The initial coefficient is η. Each additive phase differs from one by at most 2π2^L/M (all intermediate depths ≥n); the total phase error is at most 2πs2^L/M=O(n^−2). Off this event the modulus of each term is at most η, including all modular wraps.

Let i≥ceil(2s+n^(2/3)). Since E K=2s and Var K=2s, Chebyshev gives P(K>i)≤2s/n^(4/3)=O(n^−1/3) uniformly for s≤cn. Hence the terminal Fourier coefficient differs from η by at most η O(n^−1/3) at each of these positive and negative powers, and their two sets remain disjoint modulo 3^(n+s). There are 2(L+1−ceil(2s+n^(2/3))) such frequencies, positive for every s≤cn eventually. Squared norm on these frequencies alone proves the theorem, since L/(n log_2 3)→1. In fact for s=o(n) the energy ratio has liminf≥1.

For the additional one-image restriction start now at f_(n+1)=B_(n+1)f_n; its primitive energy is at most 3||f_n||² by the l² operator bound. It is nonzero by the just-proved lower estimate. After s−1 more transfers the ratio to its own energy is at least (1−2c/log_2 3−o(1))/3. Therefore no uniform C θ^s bound (θ<1) can hold for all these positive marked inputs even after they have undergone one genuine prior transfer. Choosing fixed c>0 makes the window linear in starting depth.

The earlier approximate embedding retained all ternary sheets and revealed a conserved zero-sheet model; this proof instead only counts the small signed ordinary frequencies and therefore avoids exponential l² accumulation of the sheet errors. The exact energy upper range [7/9,9/7] and one-step sharpness can coexist with this obstruction. A proof for the fixed Syracuse law must exclude such coherent low-doubling packets via information about its actual initial seed or a nonuniform start-dependent bound. No Collatz counterexample or convergence proof is claimed.
