# Transfer 603 / S90i: a literal spectral eta limit on cyclic interval tournaments

Pinned archive [S90i](https://github.com/eliottcassidy2000/math/blob/5e3e71e238361733c0bf2aebd12a432631801676/04-computation/ln2_deep_dive_s90i.py), read in full. The old source asks for an actual tournament spectral-zeta limit giving eta(s) and log2. Two corrections: log(1+x)=arctanh(x)+(1/2)log(1-x²), with a **plus** sign before the negative logarithm. Also the ordinary positive-term zeta series diverges at s=1/2; multiplying its partial sums by 1-2^(1-s) does not approximate eta there. The present construction gives exactly the kind of finite spectral subtraction the source sought, without interpreting it as a physical QFT renormalization.

## Actual finite tournament spectrum
For odd n=2m+1 orient the cyclic interval tournament by steps 1,...,m. Its skew adjacency acts on Fourier character k by
i*(cos(pi k/n)-(-1)^k)/sin(pi k/n).
This follows by summing the geometric sine progression. Thus the positive imaginary eigenvalue magnitudes, indexed by odd k, are exactly cot(pi(2j-1)/(2n)), j=1,...,m.

Let A_n(s)=sum_{j=1}^m [pi/(2n) cot(pi(2j-1)/(2n))]^s, for real s>0. Let Z_n(s) be the same sum with sign (-1)^(j-1), a named spectral grading. For odd n and M=2n+1, then
[
\lim_{n\to\infty} \frac{A_M(s)-(M/n)^{1-s} A_n(s)}{1-2^{-s}}=\eta(s),\qquad
\lim_{n\to\infty} Z_n(s)=\beta(s)
]
for every real s>0, including the critical s=1. Here eta is the alternating Dirichlet series and beta is the alternating odd-harmonic Dirichlet series. In particular 2[A_(2n+1)(1)-A_n(1)] tends to log 2, and Z_n(1) tends to pi/4. At s=1 this is a signed finite spectral difference of actual tournaments, not an unweighted inverse-eigenvalue trace of the original 3x3 transfer matrix.

## Proof of eta and beta limits
For s>1 use 0<cot t<=1/t on (0,pi/2), so A_n(s) converges by domination to the odd harmonic sum (1-2^-s)zeta(s). Since M/n tends to2, the contrast is exactly eta(s) in the limit.

For 0<s<1, set t_j=pi(2j-1)/(2n) and g_s(t)=cot(t)^s-t^-s. Near zero g_s=O(t^(2-s)); near pi/2 its possible derivative singularity is integrable for s>0. Thus g_s has bounded variation on the closed interval after its removable endpoint extension. A midpoint Riemann sum gives, after the n^-s normalization, an error O_s(n^-s); the omitted last half-cell is of the same order. The odd harmonic partial sum has Euler summation expansion n^(1-s)/(2(1-s))+(1-2^-s)zeta(s)+O_s(n^-s), where zeta is the continued finite-part value. This identity also follows by subtracting the even terms from the ordinary harmonic finite-part sum. Consequently
[
A_n(s)=K_s n^{1-s}+(1-2^{-s})\zeta(s)+O_s(n^{-s}),
\quad K_s=\frac{(\pi/2)^s}{2\cos(\pi s/2)}.
]
The coefficient comes from integrating cot^s on [0,pi/2], beta integral pi/(2cos(pi s/2)). The scale M/n cancels the extensive term exactly. Apply the standard identity eta(s)=(1-2^(1-s))zeta(s) for s>0, s!=1; no evaluation of a divergent positive-term series is used.

For Z_n(s), the summands decrease in magnitude. Every alternating tail past index J is bounded by (2J-1)^(-s), uniformly in n, and fixed summands converge to those of beta(s). Let J tend to infinity after n to get the beta limit.

## Sharp critical expansion
At s=1 the exact asymptotic is
[
A_n(1)=\tfrac12\log n+\tfrac12[\gamma+\log(4/\pi)]-\frac{7\pi^2}{144 n^2}+O(n^{-3}).
]
In particular there is **no 1/n term**. To see it, odd harmonic sum H_(n-1)-(1/2)H_((n-1)/2) equals (log n+gamma+log2)/2 -1/(2n)-1/(6n²)+O(n^-3). The remainder is the midpoint sum for g(t)=cot t-1/t, continuous analytic at zero. Let h=pi/n, b=pi/2-h/2, a=pi/2. Its half-weighted integral correction is (1/2)∫_0^a g=(1/2)log(2/pi). Midpoint Euler-Maclaurin and the last half-cell give minus h g(a)/4 plus h²[g'(a)/24+g'(0)/48]+O(h³). Since g(a)=-2/pi, g'(a)=-1+4/pi², g'(0)=-1/3, the first correction is +1/(2n) and the second is [1/6-7pi²/144]/n². Adding yields the formula.

An especially clean physical **symmetric doubling** cancels the first order mismatch from choosing odd tournament sizes:
[
A_{2n-1}(1)+A_{2n+1}(1)-2A_n(1)
=\log2+\frac{7\pi^2/96-1/8}{n^2}+O(n^{-3}).
]
All sizes are odd, no invented even-order circulant is needed. The correction is positive explicitly. This relates the half-order spectral entropy frontier to an honest renormalized critical trace.

## Numerical replay and scope
Direct finite cotangent sums at n=101,201,401,801,1601 give n²(A_n-(log n+gamma+log(4/pi))/2) tending to -0.479772436...; n² times symmetric-doubling residual tends to 0.594658654..., with n=1601 value 0.594658433. With s=.5 and n=1,000,001, scaled contrast gives .604900601, approaching eta(.5); the s=.25 limit converges more slowly as expected. At n=4001, Z_n(1)=.785398086 versus pi/4. These numerical evaluations illustrate the proofs; all limiting statements follow from the exact spectral formula and integral estimates.

Three archive lenses: [cotangent subdivision](https://github.com/eliottcassidy2000/each-problem/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e), [Lucas and Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite Fredholm logs](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). This also complements Littlewood's recent exact cotangent twin subdivision: the limiting zeta is now a real, explicit spectrum of the cyclic interval tournament. No claim about spectral zeta on general tournaments, complex analytic continuation of the finite functions, RH, Hardy pointwise circle discrepancy or ordinary Collatz.
