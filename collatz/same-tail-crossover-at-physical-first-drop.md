# Same-tail Gaussian crossover at the actual first-drop clock

2026-12-25 UTC. The [uniform safe-clock transfer](https://github.com/eliottcassidy2000/each-problem/commit/168b14b103a44e46b59f39728097b78167bf9690) uses the deterministic budget of one bit of height loss per shortcut. For the conditional density on the rail, concentration replaces that budget by the true fair drift, without assuming independence from the join event.

Use an ordinary prefix O^a W, where W begins with E and its length t=t(a)=O(log(a+2)). Write its shifted affine form W(U)=(3^j U+D)/2^t, let r=D/2^t-1, and let T be the order of 3 modulo 2^t. Count joins to the same-tail bank of smaller roots (n+1)/2^s-1 for positive s divisible by T with s<=a. A success occurs when an exact adjusted join is realized strictly before the first central forward drop below n (the convention about the drop-step itself does not affect the results here). Densities are natural relative densities in the prescribed O^aW rail, with a and the word fixed before taking that density.

Write theta=log_2 3, gamma=1-theta/2, and C_*=(theta-1)/gamma. At the first-drop clock the success density tends to
```
erfc(b/sqrt(C_*))    when T/sqrt(a) -> b in (0,infinity).
```
It tends to 1 below that scale and 0 above it. In the near-subcritical window a^(19/40+epsilon)<=T=o(sqrt(a)), the sharper unconditional failure density is
```
(2/sqrt(pi)+o(1)) T/sqrt(C_* a).
```
More generally any sharp fixed-clock estimate for the exact formal minimum probability, uniform along the relevant parameters, transfers to first drop by the same sandwich; this includes the [all-subcritical estimate for bounded formal phase](https://github.com/eliottcassidy2000/math/commit/4e7b5d5441bf05361ceb6c41c5802068a15ec221) if one uses its stated stopped-order input. No bounded-phase assumption is used for the displayed crossover and near-subcritical claims.

## Height clock

On this rail the terminal central x is one uniform dyadic address in the natural relative-density sense: increasing the original odd-part parameter u by 2^t changes x by the odd factor 3^(a+j). Its first H further parities are therefore literally fair for any fixed H. For every fixed delta>0 smaller than C_*, set H_-=floor((C_*-delta)a) and H_+=ceil((C_*+delta)a). The log_2 slope relative to the original root after s further steps is
```
a(theta-1) + (j theta-t) - gamma s + theta(J_s-s/2).
```
All earlier prefixes are above the root for large a, since t=O(log a). The maximal fair-walk bound shows that all slopes through H_- exceed one except with exp(-c_delta a) relative probability; the one-time bound shows the slope at H_+ is below one off another event of that order. For every finite horizon and fixed rail, actual root comparison agrees asymptotically with the sign of the slope: each finite word has a fixed additive carry and slope never equals one. Thus the physical first drop is bracketed by these two deterministic horizons except with exp(-c_delta a) density. This argument brackets the clock in the same tape space as the join and does not condition the parity distribution on a join.

## Compare exact fixed-clock reads

At either horizon the same-tail compiler identifies formal higher odd counts at r with the smaller-root witnesses, except for s>a. Such an extra count needs a difference of at least a between two fair odd-count marginals over O(a) steps. For any named s the two-binomial union bound is O(exp(-c a)); summing over at most O(a) possible s keeps the error exponential. The zero-root exception has zero density. The formal phase satisfies ln(2+|r|)=O(t): the shifted affine recursion has slopes at most 3/2 and additive increments bounded by 1/2, so the normalized intercept is at most exponential in t. Thus the hypotheses of the [full fixed-window transition](https://github.com/eliottcassidy2000/each-problem/commit/2438e3c4d1fbd7515bf733d1b5fce39a232b3e5f) and [the quantitative near-subcritical constant](https://github.com/eliottcassidy2000/each-problem/commit/b7bcf18d346a6cbbf5f184a30863be2c93dcf930) hold (using slightly smaller epsilon if necessary). The time-H success event is increasing in H by persistence. Hence the first-drop failure density lies between the formal failure at H_+ minus an exponential error and that at H_- plus such an error. The fixed-clock limits above, below, and in the crossover give the assertions upon sending delta to zero. In the quantitative regime the exponential errors are negligible relative to T/sqrt(a).

This is a conditional asymptotic on an ascending family of literal integer starts. It does not settle exceptional individual tapes, and it does not identify the exact finite distribution at the stopping time.
