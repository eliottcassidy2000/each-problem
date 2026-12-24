# Sharp mixing window for the common-prefix Collatz shift register

The common-prefix pair comparison rotates its unread translation by 3^J, where J is the actual fair prefix count, Bin(N,1/2), N=n−s. For s≥3, r=ord_(2^s)(3)=2^(s−2). The following calculation is about this **prefix shift register**. It does not say whether a subsequent tail statistic retains or erases the phase.

Put U=J mod r, theta=(J−N/2)/r mod 1 and Z=(2J−N)/sqrt(N).
- If r/sqrt(N)→0, U tends to uniform in total variation; an explicit upper bound is O(exp(−c N/r²)) once N/r²≥1, with absolute constants. If also r→∞, (Z,theta) converges to a standard Gaussian independent of uniform circle phase.
- If r/sqrt(N)→c in (0,infty), the center-aligned residue distribution converges uniformly on its rotating lattice to the wrapped normal density W_c with Fourier coefficients exp(−pi² k²/(2 c²)). The limiting total variation from uniform is (1/2)integral |W_c−1|, strictly between 0 and 1. Jointly (Z,theta) converges to (G,G/(2c) mod 1), with one standard Gaussian G. Thus at the critical scale the register emphatically is not independent of the normalized common-prefix fluctuation.
- If r/sqrt(N)→infty, total variation tends to 1. The centered phase tends to zero in probability.

In particular the condition 2^s=o(sqrt(n)) used for a uniform shift lift has the correct order of magnitude, since in this application N=n−s; it cannot be replaced by 2^s=O(sqrt(n)) if the entire register is retained. This statement applies to the finite uniform input model, not a fixed Collatz orbit.

## Exact Fourier proof

For any residue j mod r, Fourier inversion on the cyclic group gives, using signed representatives |k|≤r/2 and counting the endpoint only once,
    r P(U=j) = sum_k cos(pi k/r)^N exp(−2 pi i k(j−N/2)/r).
The half-lattice shift of N/2 matters, and is included in theta. For k in this band the absolute value is bounded by exp(−c0 N k²/r²), since cos(u)≤exp(−c1 u²) on |u|≤pi/2. In the subcritical case sum over nonzero k to bound total variation. For joint convergence there, the exact mixed transform is
    E[exp(i t Z+2 pi i k theta)] = cos(t/sqrt(N)+pi k/r)^N .
For k=0 this tends to exp(−t²/2); for any fixed nonzero k and r→∞ with r/sqrt(N)→0 it tends to zero. Weak convergence on the product follows from these transforms and Gaussian tightness.

At critical scale the summands converge for each fixed k, and the Gaussian bound is summable uniformly. This proves uniformly over the rotated residue points the exact wrapped density assertion. The same density is the periodization of a centered Gaussian with variance 1/(4c²), so is continuous and everywhere positive. Its first Fourier coefficient is nonzero; thus the limiting variation is nonzero and strictly less than one. The joint limit follows already from theta=(sqrt(N)/(2r))Z mod 1. Above critical scale choose a centered prefix window of width w_N sqrt(N), with w_N→∞ and w_N sqrt(N)=o(r). Chebyshev puts probability tending to one there, but the projected uniform residue mass of that window tends to zero.

## Why it attaches to the physical prefix

The shortcut parity tape on a uniform dyadic input is uniform by triangularity. Thus J really is binomial for any split before the common-prefix suffix. The affine prefix sends a shift 2^(n−s)b with b odd to the tail translation 3^J b. The powers of 3 have order 2^(s−2) by the elementary lifting valuation v2(3^(2^k)−1)=k+2 for k≥1. The map from U to this orbit of b is one-to-one, so the variation statements transfer exactly to the full translation register. They do not prove a corresponding discrepancy for a downstream count/label which could forget that register.

Three archive lenses: [cut-and-project phases](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4) retain the real position separately from a cyclic mark; [Newton two-branch coordinates](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215) distinguish separate limiting regimes; [alignment-band confinement](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c) suggests keeping the finite center offset, here N/2 modulo r. The [single-row conductor budget](https://github.com/eliottcassidy2000/each-problem/commit/3c128d895f34b247ac00bc7fafd603261a3866ad) is the complementary single-input Fourier result.
