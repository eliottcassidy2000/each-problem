# Transfer 537 — the marked odd/even spectral split has an exact rational-drift atlas

Source [Opus S67i](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) treats the fixed-index even Q modes as if they were uniformly 1/4, leading to an incorrect limiting odd/even log ratio. Fixed-index convergence cannot be inserted into a sum of growing length. We instead classify every subsequential limit of the marked even energy under arbitrary multiplier changes of an interval tournament, including its sharp extrema.

For odd prime p, set L=log φ, R=φ^(-2), h(x)=log(1+1/(4cos² πx)), a real even periodic integrable function. For multiplier a∈{1,…,p−1}, its marked even energy is
\[
E_p(a)=\sum_{j=1}^{\lfloor(p-1)/4\rfloor} h(aj/p).
\]
Indeed at frequency 2j the geometric-series formula for the interval gives Q_(2ja)=1/(4cos²(πaj/p)). The total odd plus even energy equals log F_p independently of the multiplier. Let
\[
B_v=\int_{R^v}^{1}\frac{\arctan t}{t}\,dt
=\int_0^{2vL}\arctan(e^{-s})\,ds>0.
\]

**Theorem.** Every subsequential limit of E_p(a)/p is either L/2 or of the form
\[
L/2+\frac{(-1)^v\sin(\pi d/2)}{\pi v d}B_v
\]
for a finite rational-drift mark v≥1 and nonzero integer d. More precisely, if a/p→u/v in lowest terms and va−up=d is fixed, this is the limit; if a/p tends to an irrational or the rational drift tends to unbounded magnitude, the limit is L/2. Only actually realizable residues d on prime subsequences are asserted. Consequently
\[
\lim_{p\to\infty}\min_a E_p(a)/p=L/2-B_1/\pi,
\qquad
\lim_{p\to\infty}\max_a E_p(a)/p=L/2+B_2/(2\pi).
\]
The minimum is attained asymptotically at a=1, the maximum at a=(p+1)/2. These are real marked spectral effects even though the underlying tournaments and every unmarked spectral invariant are isomorphic.

In particular the fixed founder odd/even log-energy ratio tends to L/(L/2−B_1/π)−1≈5.999035, not the archived 7.63. It is close to six without being derived from a sixfold symmetry. The average over all nonzero multipliers has exactly E_p averaged = (⌊(p−1)/4⌋/m) log F_p by uniform multiplicative sampling. Its limiting normalized energy is L/2 as expected.

## Proof

The integrable logarithmic singularity at x=1/2 can be truncated uniformly over all multipliers: the residues aj mod p are distinct, so the sum of |log distance| on any interval of width ε around 1/2, divided by p, is O(ε log(1/ε)+log p/p) by ordering all grid distances and comparing the log sum to its integral. Thus it suffices to calculate limits for continuous periodic test functions, approximated uniformly by trigonometric polynomials.

For one Fourier character e^(2πikx), the normalized sum over j≤p/4 is a geometric progression divided by p. If a/p→irrational it tends to zero for each fixed k≠0. If a/p→u/v reduced, only k divisible by v can survive. In the latter case write k=v l. The geometric ratio is e^(2πil d/p), so if |d|→∞ (necessarily d=o(p)), the normalized progression tends to zero. If d stabilizes, summation by residues j mod v gives the limiting integral (1/v)Σ_(r=0)^(v−1)∫_0^(1/4)h(ur/v+dx/v)dx. This formula extends to h by the same truncation estimate and integrability of the limiting density (d≠0; exactly zero is impossible for large prime p and fixed rational u/v). The endpoints 0 and 1 are handled with v=1 and drift of the appropriate sign. Compactness and subsequence extraction cover every limit point.

The Fourier expansion in L¹ is
\[
h(x)=2L+2\sum_{k\ge1}\frac{(-1)^k(1-R^k)}{k}\cos(2\pi k x).
\]
This follows by factoring 3+2cos(2πx)=φ²|1+Re^(2πix)|² and 2+2cos(2πx)=|1+e^(2πix)|², taking radial limits if needed. The rational phase average keeps only frequencies divisible by v. Integrating from 0 to 1/4 gives an absolutely convergent series:
\[
L/2+\frac{1}{\pi v d}\sum_{k\ge1}\frac{(-1)^{vk}(1-R^{vk})\sin(\pi k d/2)}{k^2}.
\]
If d even it vanishes. For odd d even k vanish and the sine at odd k is sin(πd/2)(−1)^((k−1)/2); the remaining series is B_v by the power series for arctan and termwise integration. This proves the drift atlas.

Finally B_v/v strictly decreases in v because it is proportional to the average of the strictly decreasing positive function arctan(e^(-s)) on [0,2vL]. The maximum absolute deviation is B_1/π at v=1,|d|=1, with negative sign. Positive deviations at v=1 require |d|≥3, bounded by B_1/(3π)<B_2/(2π). All v≥2 are bounded by B_2/(2π), attained at v=2,|d|=1. The explicit multipliers realize both extremes along every prime sequence, and subsequence compactness proves the sharp limits. No assertion about finite-p exact extremizers is necessary.

Numerical supplemental replay (p,min normalized even energy,argmin,max normalized energy,argmax): [[101,0.06865067505767775,1,0.35860292735271726,51],[211,0.06774436744306629,1,0.3577823879207839,106],[503,0.06833060333743476,1,0.3616779495629888,252],[1009,0.06874388824384482,1,0.36239536558052926,505]]. The asymptotic bounds are approximately 0.068754 and 0.363220. Numerical ratio near 5.999 is illustrative; alternating series B_1 with terms (1−R^k)/k² for odd k bounds the numerical error by the next term, allowing separation from six by a comfortable margin.

The archive's blanket assertion that degree four Walsh contribution is zero on regular tournaments is already superseded by the exact [degree-four constant](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17). Its Paley homotopy sphere energy analogy also does not follow; the later [regular GLMY Paley(7) calculation](https://github.com/eliottcassidy2000/each-problem/commit/3cc93e0289446189ab88001d22b0d243912260b7) gives a precise separate convention. Here the marked energy is not an intrinsic homology invariant at all.

Three archive lenses: [affine/Möbius ratio constraints](https://github.com/eliottcassidy2000/math/commit/f837f92de9acab8e1dc88e6ea756679218db7350) warn that ratios require physical alignment; [elementary Turán discriminant](https://github.com/eliottcassidy2000/math/commit/ef3dceba78e62e82f3705663b4032536eb57b922) motivates a direct monotonicity bound in place of a fit; [staircase odd-cycle counts](https://github.com/eliottcassidy2000/math/commit/d9e9dd45db72df7816b07b4b7162d78878afbff6) keep the integer cutoff rather than its limiting density. Riemann's [primitive high-ratio phase obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6ad2d43d5778d18ff83f46f706ea21514b071db7) also retains a named rational drift even when the coarse ratio converges. This is the spectral counterpart, not a Lonely Runner theorem. 
