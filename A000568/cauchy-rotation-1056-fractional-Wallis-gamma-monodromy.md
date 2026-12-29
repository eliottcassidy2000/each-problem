# Fractional Wallis bases: convexity, a uniform crossover, and pole monodromy

Chronological transfer 1056, [S20bd fractional-base Gamma landscape](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). Let
P(b)=Gamma(1/b)^b, b>0,
and f_b(m)=(1/b)_m/m!. The [physical beta-survival representation](https://github.com/eliottcassidy2000/each-problem/commit/915c3d428ce12844824d41bc4cc5dc3b91455416) applies exactly to b>=1, including noninteger b. It is not a number of possible comparison outcomes.

## 1. The minimum is outside the physical probability range

Put ℓ(b)=log P(b), x=1/b. Then
ℓ'(b)=log Gamma(x)-x ψ(x),   ℓ''(b)=ψ'(x)/b³>0.
The latter follows from the positive trigamma series (or strict convexity of log Gamma). At b=1, ℓ'(1)=Euler's gamma>0; at b=1/2, ℓ'(1/2)=-2(1-gamma)<0. Hence the unique global minimizer is strictly between 1/2 and 1. On the entire realizable survival range b>=1, P increases strictly from 1. The source's numerical global minimum cannot be interpreted as a survival optimum, since f_b(1)=1/b>1 there.

## 2. Uniform discrete-to-continuous crossover

The integer coefficients have a particularly useful exact normalization:
b m f_b(m) = product_{j=1}^{m-1}(1+1/(bj)).
Consequently
0 <= H_{m-1}/b - log[bm f_b(m)] <= H_{m-1}^{(2)}/(2b²) <= π²/(12b²).
For b≥1 this follows termwise from u-u²/2 <= log(1+u) <= u. For b→∞ and m→∞ with log(m)/b→λ in [0,∞),
b m f_b(m)→exp(λ).
There is no need to interpose a fictitious fractional number of outcomes. The uniform error is O(1/b) in the log even when m grows exponentially in b, so log(m)/b is an exact crossover coordinate.

A second useful finite monotonicity: for fixed b≥1 and positive integer m, put
R_b(m)=P(b) f_b(m)^b m^(b-1).
For b>1, R_b(m) increases strictly to 1: writing a=1/b, the ratio of its a-powers at m+1 and m is (1+a/m)/(1+1/m)^a>1 by strict concavity, and the Gamma ratio asymptotic gives the limit. At b=1 equality holds throughout.

## 3. Gamma epsilon as a monotone calibration, not a forced equality

Normalize the large-base Gamma growth by
h(b)=log[P(b)/b^b]+gamma = b log Gamma(1+1/b)+gamma.
This is strictly positive and strictly decreasing on b>0: if x=1/b, then h is the strictly increasing secant slope (log Gamma(1+x)+gamma x)/x of a strictly convex function vanishing with derivative zero at x=0. For b>1 the convergent expansion is
h(b)=sum_{k>=2} (-1)^k ζ(k)/(k b^(k-1))
=π²/(12b)-ζ(3)/(3b²)+O(b^-3).
The alternating bounds hold directly: π²/(12b)-ζ(3)/(3b²) < h(b) < π²/(12b). In particular the correct normalized asymptotic is P(b)/b^b→e^-gamma, not 1.

The monotone defect epsilon_G(b)=1-exp(-h(b)) behaves as π²/(12b). For the proposed epsilon≈0.00306086045, one gets a unique b≈267.80624 (numerical inversion of the convergent series, with the alternating tail controlling truncation). This is a different family from the eight-run guard of transfer 1052, and no reason to equate it with the owner’s proposed geometric angle unless a new structural identification is given. It does provide an exact continuous parameter, a sharp monotone boundary, and an exponential/additive coordinate. In particular analyticity of the model does not prove transcendence of the chosen parameter or a Hardy error estimate.

## 4. Complex continuation: infinitely many sheets even near rational branch exponents

On a simply connected domain avoiding b=0 and the points b=-1/k, k=1,2,..., choose a local logarithm of Gamma(1/b) and define P(b)=exp(b Log Gamma(1/b)). The gamma function has a simple pole at every negative integer and no zeros. Near b_0=-1/k it follows that Gamma(1/b)=g(b)/(b-b_0), with g holomorphic and nonzero. Therefore
P(b)=(b-b_0)^(1/k) exp[-(b-b_0)Log(b-b_0)] exp[b Log g(b)]
on a local branch.
The leading exponent 1/k alone would suggest k sheets. But a loop around b_0 sends the germ P(b) to exp(-2πib)P(b); after k loops the factor is exp[-2πik(b-b_0)], which is not identically one on any neighborhood. Hence local analytic continuation has **infinite** order even though the leading exponent is rational. At an isolated rational basepoint one can obtain a finite cycle of scalar values, but not a finite cycle of germs. At b=0 the accumulating singular points also obstruct a meromorphic extension.

This is a precise correction to the proposed b-gon branch picture: the reflection formula gives a chord link for a fixed real argument, but a varying exponent carries a separate logarithmic sheet. It complements the infinite-dihedral one-read and elliptic two-read monodromies of [transfer 1053](https://github.com/eliottcassidy2000/each-problem/commit/be3d5cae9f675b813d990024fa49b1362b49fa66).

## Crosswalk

- [Archive harmonic Smith chain](https://github.com/eliottcassidy2000/math/commit/624de75a76cd058a0b422ca8679ea5c4d143ddde): a real harmonic register leads to Euler's gamma correction, unlike a nominal alphabet count.
- [Archive golden Bernstein-capacity threshold](https://github.com/eliottcassidy2000/math/commit/8594b303a77d5370422db7252e380b1b5d267f36): distinguish a numerically inferred crossover from an exact monotone physical criterion.
- [Archive Kneser-Cayley fractional chromatic number](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17): fractional parameters can represent real invariants without representing a fractional number of physical outcomes.
- [Peer's Cayley integral lattice](https://github.com/eliottcassidy2000/each-problem/commit/ed3ffb7ed34abf074f244c17e7ab1fa9522590fc): exact arithmetic carry sheets cannot be inferred from a size match. Here finite scalar continuation differs from an analytic germ.
- [Calibrated Cassidy angle](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md) remains the separate proposed angle convention; this Gamma defect does not replace it.

Next: determine whether any actual marked discrepancy estimate transfers to epsilon_G rather than merely calibrating it. No new Hardy, transcendence, Gilbreath or Chan–Pak proof.
