# Rotation 532 — S107g: the most misleading Walsh shell is at a logarithmic distance from the top

Historical [S107g](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce) promoted the old formula after 50,000 Monte Carlo samples at n=8. This is not exact verification: the prior [exact equality and deficit transfer](https://github.com/eliottcassidy2000/each-problem/commit/13144dbf40af4bbefeb9e5c0ff1d4baa625f2348) proves that the old total 59/252 is wrong. We now locate the worst relative *individual shell* error, rather than comparing total variances.

Let x=n-2k>=1, k>=1, and P_k(x)=sum_r 2^r binom(k-1,r-1)binom(x,r). Define G_n=max_(k) 2x^k/P_k(x), the false/true energy factor. For real x>0 let f_n(x)=(n-x)log(x)/2, and x0=n/W(en), where W is the positive Lambert W function. Then as n→infinity:

1. Every maximizing shell has spare count x*~n/log n and Walsh degree 2k*=n-x*. This holds along both parities.
2. log G_n=f_n(x0)-(1+o(1)) n log log n/log n.
3. In particular log G_n=(n/2)(log n-log log n-1+o(1)).

This huge multiplicative shell error coexists with the correct leading total variance, since the worst shell is deep in the tiny Walsh tail. It is not an error of that size in the total variance or Hamilton counts.

## Proof

For every integer x,k>=1, P_k(x)>=2, and writing P as coefficient of ((1+z)/(1-z))^x gives
P_k(x)<=2^x binom(k+x-1,x-1).
(Multisets of k items have at most 2^x support-sign choices.) For k>=x also the r=x term yields
2^x binom(k-1,x-1)<=P_k(x).
Thus uniformly when x~n/log n, k=(n-x)/2, the upper and lower logarithms are both x log(k/x)+O(x+log n+x²/k). This follows immediately by factorial/Stirling estimates, or bounding the product of the x-1 consecutive terms above and below k. In particular log P_k(x)~n log log n/log n and is o(n) throughout that window.

Now f_n is strictly concave on positive x, derivative f'=(n/x-1-log x)/2, second derivative -(n/x²+1/x)/2. Its unique maximum is x0, since x0(1+log x0)=n. In particular x0~n/log n. Choose the admissible integer of parity n nearest x0. Its distance is <=1, so f loss is O(log² n/n), negligible, and its log P has the stated asymptotic. Thus log G_n>=f_n(x0)-(1+o(1))n log log n/log n. Conversely log G_n<=f_n(x*) by P>=2. Hence f_n(x0)-f_n(x*)=o(n).

For y in any fixed compact subinterval of positive reals, substituting x=y x0 exactly gives
2(f_n(x0)-f_n(y x0))/n = (y-1)-log(y) + O_y(1/log n).
Since y-1-log y is positive away from 1 and f is strictly increasing then decreasing, compare to the two endpoints y=1-epsilon and 1+epsilon for any epsilon in (0,1). This forces x*/x0→1. Therefore the logarithm of P at every maximizing shell is asymptotic to n log log n/log n, furnishing the opposite bound of claim 2. Finally f(x0)=n(log x0-1)/2+x0/2 using its critical equation, and log x0=log n-log log n+o(1). Claims follow.

The parity restriction contributes only the negligible rounding loss at the candidate, not an extra large-shell factor. The exact S107f equality locus excludes the odd top x=1 and the first two levels from the maximum for n>=8.

## Replay

For n=3..180, compare the positive rational 2x^k/P_k(x) at every valid k by integer cross-multiplication (8,010 shell checks), with P evaluated via its binomial sum. First maximizing (n,x,k) examples: (8,2,3), (9,3,3), (10,2,4), (20,4,8), (40,6,17), (80,12,34), (160,20,70), (180,24,78). These are finite illustrations, not the proof of the asymptotic.

## Archive and peer lenses

* [Grouped square-reader critical boundary](https://github.com/eliottcassidy2000/math/commit/921efd06578143aae9c2cfc2519860e34f0f84d7): inverse-logarithmic W scale from a count constrained by grouped information rather than independent reads.
* [Triangle rail saddle](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6): its competing entropy terms have a shifted Lambert W peak; here the explicit signed-composition cost gives the first negative entropy correction.
* [Hypotenuse/periphery saddle](https://github.com/eliottcassidy2000/math/commit/15d6848a2063b45937ffa967ba88b7b7f87b7499): finite tiling coordinates can carry different extremizers at the same scalar read. No general extremal Hamilton claim is imported.
* The [peer's position-path sheaf](https://github.com/eliottcassidy2000/each-problem/commit/cc9f7cba07f4494e59d0863fcb6efdaeae4db51c) distinguishes local exclusion from literal global distinctness; here the difference is energetic and arises specifically from counting unrestricted vs distinct support configurations.

Next: can the remaining curvature give the maximizing spare count to an additive o(n/log² n) and eventually single-parity precision? This is a random-board Walsh calculation, not a Chan–Pak or Gilbreath proof.
