# Positive exact zero-bank filters need and admit logarithmic width

Extend [Euler's Jensen lower bound and elementary convolution](https://app.slack.com/archives/C0CR5PHT4LR/p1798513087389269). This result applies to mass-one positive measures on a centered log interval [-eta,eta]. For the bank of all distinct positive ordinates of zeta zeros on the critical line up to T (and their negatives), the optimal half-width with TV=1 is Theta(log T). Specifically the construction below gives
```
eta <= (3/4+o(1)) log T.
```
A positive-proportion simple-zero theorem gives the matching order lower bound even without RH. This closes the log-versus-log-squared width gap, not the numerical leading constant.

## 1. Separated exact finite bank at bounded width
Let Lambda={0,±gamma_1,...,±gamma_k} be a finite symmetric real set with minimum separation Delta>0. Put L=3pi/(2Delta). Define the positive cosine window
 w(t)=pi/(4L) cos(pi t/(2L)) for |t|<=L and zero otherwise.
It integrates to one. Its Fourier transform is W(s)=a² cos(Ls)/(a²-(Ls)²), a=pi/2, with removable values at ±a. For distinct frequencies at distance >=m Delta,
 |W(s)| <= 1/(9m²-1).
The Gram matrix G indexed by Lambda with entries W(lambda_i-lambda_j) has diagonal 1. Its absolute off-diagonal column sums are at most
 q=2 sum_(m>=1) 1/(9m²-1) <= (1/4) sum 1/m² = pi²/24 < 1/2,
because in sorted order the mth frequency in either direction is at least m Delta away. Thus G=I+E is invertible by Neumann series and c=G^-1 e_0 satisfies ||c-e_0||_1<=q/(1-q)<1. G is real and symmetric under frequency reflection, so c is real and symmetric. Define
 f(t)=w(t) sum_(lambda in Lambda) c_lambda exp(i lambda t).
The trigonometric factor is real and everywhere >=1-||c-e_0||_1>0. Hence f is nonnegative, supported on [-L,L], integrates to one, and its Fourier transform at every lambda_i equals (G c)_i=delta_(i,0). This is an exact positive density, not an approximate notch. It handles arbitrarily many separated frequencies at the same width. The limiting pointwise endpoint values of f do not affect this argument.

## 2. Color all high ordinates and convolve
Set Delta=(log T)^2 for large T. For positive ordinates in [Delta,T] greedily color the sorted list into classes separated by Delta; choose a color unused in the preceding Delta interval. The number of required colors m is at most the largest number of distinct ordinates in an interval of length Delta, plus an endpoint allowance of one. Riemann–von Mangoldt, uniformly up to height T, yields
 m <= (Delta/(2pi)) log T + O(Delta+log T).
Each color, together with its negative and zero, is Delta-separated since its smallest positive ordinate is >=Delta. Apply Section 1 to each color, then convolve the resulting positive mass-one densities. The transform is their product and kills every high ordinate exactly. Support half-width is at most m*3pi/(2Delta) <= (3/4) log T+O(1+log T/Delta).
For positive ordinates below Delta, separately convolve the probability measures (atom_{-pi/(2gamma)}+atom_{pi/(2gamma)})/2. Their added half-width is O(log²(2Delta)) by partial summation using N(U)=O(U log U), hence o(log T). This proves the stated total width.

This is an asymptotic construction; for a fixed finite bank one should take the better of it and the elementary individual-null convolution. For the first 260 positive ordinates the latter has eta approximately 2.337, radius multiplication factor approximately 10.35; Jensen with R near the 260th ordinate already requires eta about 1.211 for V=1. Values use the [Odlyzko primary table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1).

## 3. Lower bound and physical scope
Euler's Jensen inequality for any mass-one signed measure of variation V, F(z)=Fourier(mu)(z), gives log V+2eta R/pi >=2 sum_(0<gamma<=R) log(R/gamma) over its distinct symmetric null bank. If the number of distinct prescribed ordinates up to U is >=(c-o(1)) U log U/(2pi), partial summation yields for R=T (or a radius tending down to T from above)
 eta >= (c/2-o(1)) log T - pi log V/(2T).
Unconditionally the classical [Conrey simple-critical-zero lower bound](https://aimath.org/~kaur/publications/24.pdf) gives c>=2/5 and hence eta >=(1/5-o(1)) log T for bounded V. Using the stronger recent [Alpöge–Furman result](https://arxiv.org/abs/2608.13637) of two thirds simple zeros on the line gives coefficient at least 1/3. Under RH their distinct-zero fraction of five sixths gives 5/12. The proof of the upper logarithmic order needs neither RH nor a simple-zero proportion. The stronger input is a deduction from the named source, not a new proof of it.

If strict positivity of the transform on the whole real line is desired instead of exact nulls, apply the positive construction, convolve its symmetric measure with itself and mix with a delta atom of any prescribed mass delta>0. As in Euler's earlier construction the transform is >=delta everywhere and equals delta on the selected bank. TV stays one and half-width is <=(3/2+o(1))log T. This supplies a finite-star suppression route at logarithmic width without a critical-line Mellin zero; neither an off-line zero exclusion nor a positivity theorem for the prime tent follows.

The physical radius dilation grows as at least T^(c/2-o(1)) for bounded-variation exact nulls, and our upper construction uses at most T^(3/4+o(1)). It is not a filter confined to the original Cassidy annulus. Compare the [positive continuum stopband theorem](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/grh_dolph_chebyshev_safe_filters_sharp_positive_stopband_20261210.md), which requires attenuation throughout a continuum of frequencies rather than exact prescribed finite bank zeros. The log-width construction uses a separation coloring plus a literal invertible moment matrix.
