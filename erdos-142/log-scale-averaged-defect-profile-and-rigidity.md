# Averaged power defects on logarithmic scales

Let F(x)=log(floor(e^x)/r_3(floor(e^x)))+d log log(floor(e^x))−B, with fixed d≥0 and B, and put
```
D_p(x) = F(p²x) − F(px)²/F(x),
M_p(X) = X^(-1) integral_[X,pX] |D_p(x)| dx.
```
These are logarithmic-scale averages of the absolute defect, not the arithmetic signed means of [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Assume the actual standard growth bounds c x^κ≤F(x)≤C sqrt(x), κ>0. No averaged defect hypothesis below is known here for actual r_3.

**Results.** If M_p is bounded for one p>1, then for some η∈[κ,1/2] there is a positive profile H(px)=p^η H(x), with F(Xt)−H(Xt) of bounded L¹ norm over 1≤t≤p. If M_p→0, that norm is o(1); if M_p(X)=O(X^(-β)), it is O(X^(-β)). If a second multiplicatively independent q has M_q bounded, H is necessarily C x^η almost everywhere. In that case F(x)~C x^η holds pointwise even when the input averages are merely bounded; faster square-lane decay β>η gives the full additive o(1) and hence the relative r_3 asymptotic from the dossier. In particular β>1/2 is a sufficient condition independent of the unknown η.

## From one averaged lane to a profile

Put Q(x)=F(px)/F(x). The identity Q(px)−Q(x)=D_p(x)/F(px) and bounded shell averages imply
```
integral_[1,p] sum_(j large) (j+1)|Q(p^(j+1)t)−Q(p^j t)| dt < infinity.
```
The lower power bound makes the j weights summable. Thus for almost every base t, the ratios converge to a positive limit and the sum of their absolute deviations from the limit is finite. Positivity and limits in [p^κ,sqrt p] follow by comparing the eventual ratio to the upper and lower growth bounds. Moreover the partition inequality supplies F(y)≥F(x)−log(1+2 exp(x−y)) for y≥x at large x. Interleaving any two good bases as in the [single-power selector](https://github.com/eliottcassidy2000/each-problem/commit/715d2080d7e3fac13f19c74a67aeb7a7924e0367) gives a common ratio A=p^η. The summable ratio deviations then give a finite positive limit H(t)=lim_j A^(-j)F(p^jt) for almost every t, and H(pt)=A H(t).

By sandwiching a compact t interval between two good bases (allowing p shifts), F(p^jt) is between fixed positive multiples of A^j uniformly on that interval. Resum the exact ratio difference to get, there,
```
|F(p^(j+1)t)−AF(p^jt)| ≤ C sum_(s>=0) A^(-s)|D_p(p^(j+s)t)|.
```
Next telescope this first-order difference to H. Taking L¹ gives the claimed bounded, vanishing, or polynomially decaying residual, respectively. The same proof works on any fixed positive compact interval of t, by finitely many p-dilates of the fundamental interval. No pointwise small-defect assumption was used.

## A second bounded lane removes the phase

On each fixed positive compact t interval, A^(-j)F(p^jt) tends to H(t) in L¹ with a uniform positive lower bound and upper bound. Since M_q is bounded, the normalized q-defect tends to zero in L¹ there: each such interval is covered by a bounded number of q-shells. Passing to the limit gives H(q²t)H(t)=H(qt)² almost everywhere. Put log H(e^u)−ηu=h(u), periodic of period log p and essentially bounded. For almost every u, the sequence h(u+k log q) has zero second difference for all integer k, hence is constant in k by boundedness. The irrational rotation forces h to be constant almost everywhere. An elementary finite monotone sandwich (using the same partition inequality after division by A^j around continuity points of C t^η) upgrades normalized convergence to uniform on compact t intervals. This yields the claimed pointwise leading log-deficit equivalent. An additive L¹ estimate alone is not the pointwise additive equivalent for r_3.

## Upgrading sufficiently fast decay

Suppose the square-lane rate is O(X^(-β)), β>η. On a slightly enlarged shell in x, the mean absolute additive residual to C x^η is O(X^(-β)). At x in the central shell, if a positive residual of size h is larger than a constant times X^(η−1)log X plus X^(-M), it persists at size at least h/2 on a right interval of length comparable to h X^(1−η): start that interval at distance M log X and use the exponential partition slack plus the derivative O(X^(η−1)) of the comparison profile. A negative residual persists to the left by the same comparison. The enlarged shell contains these intervals after choosing the constants, since the leading equivalent has already been proved. Thus h²X^(-η)≪X^(-β), and the uniform residual is
```
O(X^((η−β)/2)+X^(η−1)log X+X^(-M)).
```
It tends to zero. Exponentiating F(x)=C x^η+o(1) recovers the dossier's equivalent with the fixed d,B. Neither the shell bounds nor a progression-specific mechanism to prove them is supplied by this reduction.

Three historical comparisons: [position-parity spectral duality](https://github.com/eliottcassidy2000/math/commit/29352803fd6148320fa97830c41fbb5348e68d76) keeps distinct measurements of the same board rather than forcing a shared profile from one register; the [variation barrier for naive discrepancy](https://github.com/eliottcassidy2000/math/commit/99155b43fcba39d2f86dbfcd95676b069f4973cd) illustrates why an average does not bound a local excursion without a separate persistence estimate; [the score-neutral parity square](https://github.com/eliottcassidy2000/math/commit/3cd7aeff28e1d755a989b73a7e67268819ba5f3a) distinguishes a conditional mean from a realized count, as here the log-scale mean and arithmetic pointwise asymptotic are not interchangeable.
