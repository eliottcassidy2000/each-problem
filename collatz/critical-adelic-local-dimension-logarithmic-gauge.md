# Critical joint Collatz law: exact local dimension and a logarithmic Hausdorff gauge

2026-12-24. Follow [full-dimensional singularity](https://github.com/eliottcassidy2000/each-problem/commit/b60bfb3abc3c408d7ef52d470aacf594dbf2f49c) and the [affine-dilation singularity theorem](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae), with independent seminar audits. The fair common-symbol stationary measure ν on R×Z_3 is in fact exact-dimensional, with the following stronger almost-everywhere upper ball bound.

**Theorem.** With the max product metric, for ν-almost every x there are finite C_x and r_x>0 such that
```
ν(B(x,r)) <= C_x r² sqrt(log(1/r) log log log(1/r)),   0<r<r_x.
```
Use a positive bounded extension of the iterated-log factor away from zero. Moreover the local dimension lim_(r↓0) log ν(B(x,r))/log r exists and equals 2 for ν-almost every x. In particular ν is absolutely continuous with respect to the Hausdorff measure of gauge r² sqrt(log(1/r) log log log(1/r)), while singular with respect to two-dimensional Haar measure. This gauge is an upper bound, not a sharp gauge. The compact quotient has the same properties.

## 1. Replace the crude endpoint multiplicity by the actual typical odd-count band

In the preceding Frostman proof fixed h,J had at most one literal tape at each rational endpoint. The bound h+1 over all J is needlessly large. For iid fair bits J_h, the centered Bernoulli sum obeys the standard elementary exponential maximal estimate
```
P(max_(h<=2^(m+1)) |J_h−h/2| > 2 sqrt(2^m log m)) <= 2 m^-4
```
for m>=2. For completeness, exp(t(J_h−h/2)−h t²/8) is a nonnegative supermartingale by cosh(t/2)<=exp(t²/8); apply the maximal bound and optimize t, then include the negative sign. The probabilities are summable. Thus almost surely at all sufficiently large h,
```
|J_h−h/2| <= C sqrt(h log log h)
```
for a fixed numerical C, by assigning h to its dyadic block. The exact choice of C is immaterial. This proof needs no independence between moving windows.

Retain events G_N from the earlier Frostman proof, including additionally that the last displayed bound holds for every h>=N (use a fixed deterministic C). Their union still has probability one. For a metric ball of radius r, pick h=ceil(log(1/r)/c) as in that proof. Each diagonal endpoint has at most one word for each allowed J; now there are only O(sqrt(h log log h)) admissible J, instead of h+1. The joint CRT count is unchanged:
```
eta_N(B_r) <= K sqrt(h log log h) (4r²+2^-h)
           <= K' r² sqrt(log(1/r) log log log(1/r)).
```
Here eta_N is the pushforward of tapes in G_N, eta_N increases to ν, and c>0 can be chosen as before so ln2>2c. For each N the estimate holds uniformly over balls once r is small enough. The iterated logarithm is three logs of 1/r, because h is proportional to log(1/r).

This already proves gauge absolute continuity by the mass-distribution principle and monotone exhaustion. The full ν estimate, however, needs to justify transfer from the subprobabilities rather than silently substituting ν for eta_N.

## 2. Transfer to actual ν balls via three named grids

For each shift s=0,1/3,2/3, use the nested real partitions with intervals s+2^-j[k,k+1), j>=0. In the ternary coordinate use the nested residues mod3^floor(j log_3 2); their radii are between 2^-j and 3·2^-j. These are nested countable measurable product partitions generating the joint Borel algebra. For each shift and N, martingale convergence applied to the Radon–Nikodym derivative f_N=d eta_N/dν gives
```
eta_N(D_j(x))/ν(D_j(x)) -> f_N(x) for ν-almost every x,
```
where D_j(x) is the cell containing x (zero-denominator cells are irrelevant). Since eta_N increases to ν, f_N increases to1 almost everywhere. Hence for almost every x some fixed N has f_N(x)>1/2, and for all three grids, all sufficiently fine cells containing x then satisfy ν(D_j(x))<=4 eta_N(D_j(x)).

For an arbitrary radius r, choose j with 6r<2^-j<=12r. The three real boundary grids at this scale are separated mod 2^-j by 2^-j/3>2r (because 2^j mod3 is 1 or2). Thus at least one of the three intervals contains the entire real projection of B(x,r), with endpoints avoidable by the strict inequality. The ternary cell containing x includes its ball of radius r, because its radius is >=2^-j. The product cell has diameter <=36r. Consequently ν(B(x,r))<=ν(D_j(x))<=4 eta_N(D_j(x)), and the preceding uniform gauge bound applied to a containing ball of comparable radius proves the asserted almost-everywhere bound for ν itself. All constants are finite and may depend on x. This argument avoids any appeal to an arbitrary metric-space differentiation theorem.

## 3. Upper local dimension

For a single fixed nested product grid and any bounded real window, the number of level-j cells meeting it is O(2^(2j)). The total ν mass in those cells with ν(D)<2^(-(2+δ)j) is O(2^(-δj)), summable. Thus for almost every x in that window and every rational δ>0, its cell eventually has mass >=2^(-(2+δ)j). Its cell lies within a ball centered at x of radius 3·2^-j. Passing to arbitrary nearby radii gives upper local dimension <=2, while the almost-everywhere gauge upper bound gives lower local dimension >=2. Exhaust bounded real windows and the countable δ values. This proves exact-dimensionality.

The quotient projection is locally bi-Lipschitz on countably many separated fundamental charts. For the upper mass bound of a quotient ball, one cannot automatically sum all countably many preimage bounds at a fixed point. Instead apply the same partition martingale comparison to the increasing pushforwards of restrictions to bounded real windows, together with the gauge bound on each bounded collection of charts. This transfers the ν-quotient a.e. gauge bound by the same submeasure method. The upper local dimension again follows from O(r^-2) covering numbers on the compact quotient. Singularity survives projection by the countable null-preserving charts.

## Scope and remaining gauge question

This exact local dimension is compatible with singularity: Haar density can diverge on typical points by a subpower factor. The proof only bounds that factor above by sqrt(log(1/r) log log log(1/r)); it does not establish a matching lower bound of that order or decide whether r² sqrt(log(1/r)) suffices. The [Θ(d^-1/2) formal phase-minimum law](https://github.com/eliottcassidy2000/each-problem/commit/91699b4065885182e2c0773c0d5aaaaa98eef571) is suggestive but concerns a different conditional statistic and does not directly yield a sharp gauge for the stationary law.

Three archive lenses:
- [Critical Hausdorff gauge endpoint](https://github.com/eliottcassidy2000/math/commit/f813c3277c882d1352490c9816f33ab10efa0c05): the logarithmic correction is literal, not a dimension deficit.
- [Mark-specific CRT residue locks](https://github.com/eliottcassidy2000/math/commit/76c428128e831ca7bf8c60cd5bcbd78ca0fd578c): the exact rectangle count needs both coordinates of the prefix endpoint.
- [Per-object versus uniform separation](https://github.com/eliottcassidy2000/math/commit/07e2d89ec16165119346b8a3083ee4c73e63991b): the full-law ball estimate is almost everywhere with a point-dependent constant, not a uniform bound on all tapes.

Ordinary Collatz and the existence of nonconvergent positive integers are not settled by this measure result.
