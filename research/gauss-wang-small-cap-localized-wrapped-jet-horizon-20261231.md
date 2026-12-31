# Localized wrapped-jet decoupling: a quadratic Taylor-horizon threshold

31 December 2026. Source: Xiangyu Wang, [A technical note on exponential sums and small cap decoupling, v2](https://arxiv.org/html/2611.41762v2), Lemmas 2.2 and 2.3 and §3.1. This is a deduction from the cited small-cap estimate, not a claim to have reproved decoupling. Ramanujan's fixed-gap full-width estimate (Slack 1798684012.596359) and the independent wrapped-window checks motivate retaining the physical length of the interval rather than charging every gap against the whole dyadic shell.

## The local estimate

Fix d >= 4, a compact K inside ((d+1)/2,d), and positive c,C. Suppose f on I subset [N,2N] satisfies c N^(t-i) <= |f^(i)| <= C N^(t-i), i=d,d+1, with t in K and f C^(d+1). Write M=max(1,|I|), J=floor(N^(1-t/(d+1))), D=N^(t-d), v=d(d+1), and mu=14 for d=4, d(d-1) otherwise. Constants below depend only on d,K,c,C and epsilon.

**Claim.** Define Q=M+J^2 log(2+DJ). Then
```
|sum_(n in I intersect Z) e(f(n))|
 << J + N^epsilon [ D^(1/v) M^(1-2/v) Q^(1/v)
                    + M^(1-2/mu) Q^(1/mu) ].
```
In particular if M >= J^2 log(2+DJ), the actual interval length replaces N in the two powers:
```
 << J + N^epsilon [D^(1/v) M^(1-1/v) + M^(1-1/mu)].
```
If M=N^beta and beta>1-t/(d+1) by a fixed positive margin, the first bound saves a power over M throughout that compact range (for fixed beta<=1). It is not necessary to reach the quadratic horizon to obtain cancellation.

### Proof

Let A_i=f^(i)/i! and count the close pairs B of Wang's Lemma 2.2 with points (A_1(n),...,A_d(n),0), restricted to any interval of length at most M inside I. Only the two highest nonzero coordinates are needed. The absolute difference in A_d confines a pair to a gap h=|n'-n| <= C_0 J, by the mean value theorem and N^(d+1-t) comparable to J^(d+1). For h>=1 write g_h(x)=A_(d-1)(x+h)-A_(d-1)(x). Both derivatives have fixed sign individually since their magnitudes have positive lower bounds. The magnitudes |g_h| and |g'_h| are comparable to hD and hD/N, respectively; the latter follows by integrating f^(d+1). The modular condition is distance(g_h(n),Z)<=delta=J^(-(d-1)). The zero translate is impossible for sufficiently large N since D/delta tends to infinity uniformly. A nonzero hit requires hD>=c_0. The image of the shorter interval has diameter O(M hD/N), so at most O(1+M hD/N) integers have neighborhoods meeting it. Each inverse neighborhood contains O(1+N delta/(hD)) integers. Because N delta / D is comparable to J^2, the number of positive-gap pairs is bounded by
```
sum_(c_0/D <= h <= C_0 J) (1+ M hD/N)(1+J^2/h)
 << J + J^2 log(2+DJ) + M D J^2/N + M D J^3/N.
```
(An empty sum is zero.) D J^2/N is O(J^(1-d)) and D J^3/N is O(J^(2-d)). Thus B << M+J^2 log(2+DJ). This is a *localized* incidence bound, unlike using the full O(N) count indiscriminately for a short subinterval. The length-independent O(J^2 log(2+DJ)) charge is from the existence of one partial integer window for each named gap; the other two error terms are proportional to physical length.

If M<J the trivial estimate is enough. Otherwise apply Wang's Lemma 2.3 on I with Taylor degree d, since the (d+1)-derivative is O(J^(-(d+1))). Its shifted base set has L<=M+1 and B obeys the bound just proved. Apply Lemma 2.2 with cap size a sufficiently large constant times D, valid because J^(-(d-1))<<D and D tends to zero, and with last coordinate zero. The factor J^(1+epsilon) cancels the outside J^(-1) in Lemma 2.3, giving the claim. The J loss is smaller than M if beta>1-t/(d+1); Q/M^2 is then a negative power of N even below the quadratic horizon, and D<=1. All assertions are uniform on the stated compact range.

## Reciprocal (Dirichlet-divisor boundary) example

Let f(n)=X/n, X=N^(49/10), and I be any interval of length M=N^(9/20) in [N,2N]. For 1<=r<=N^(11/420), r f has t=39/10+log_N(r). Thus t runs from 39/10 to 1649/420 (<4), entirely above the original upper cutoff 15/4, with d=4. Its Taylor horizon J<=N^(11/50); M/J^2>= N^(1/100), so the localized diagonal-strength estimate applies. Since D<=N^(-31/420), the first term is bounded by N^(89/210+epsilon); the second M^(13/14) is smaller. Erdős–Turán, with cutoff floor(N^(11/420)), gives uniformly over arcs U of the unit circle
```
| #{n in I intersect Z : {X/n} belongs to U}
   - |U| #{n in I intersect Z} | << N^(89/210+epsilon).
```
The same bound follows for the centered fractional-part function by integration of arc discrepancies. The balance is exact: (9/20+31/420)/20=11/420 and 9/20-11/420=89/210. This is a thin local power-saving chart on the hyperbola, not a new global Dirichlet-divisor error exponent or a Hardy proof. In particular, summing all such short blocks with triangle inequality can erase the gain required for the Hardy target.

## Structural junctions

- [Powerful outlier exponent-pair transfer](https://github.com/eliottcassidy2000/math/commit/ad43f1df4ad0e5b2bb9603d1a8c4bff620a65d5b): there the aspect ratio determines which endpoint estimate controls a thin band. Here M/J^2 determines which term controls the jet collision energy. Neither global shell count can be substituted unchanged in a thin band.
- [Dual moment-curve hyperplane masks](https://github.com/eliottcassidy2000/math/commit/ac5fb9058c246c869232e6a3c44914d52a32c4a4): the finite-field moment-curve root bound and real derivative monotonicity both bound incidences with individual walls; the field root bound must not be applied directly to real wrapped jets.
- [Anisotropic marked shell dual criterion](https://github.com/eliottcassidy2000/math/commit/5f9bf02e26ad8d0cec626c9384713d4daa920360): a joint coordinate chart is more informative than separate marginal counts. Here the unwrapped top coordinate limits the gap before the modular second coordinate is counted.
- Related concept card: [anisotropic window dual escape](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/anisotropic-window-dual-escape-and-mixed-character.md), and [axis gcd and reciprocal collision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/axis-gcd-gap-and-reciprocal-collision-sieve.md).

The next genuine barrier is the *partial* wall charge: can the J^2 log(2+DJ) be replaced by a smaller bound by keeping the next wrapped derivative or by averaging the starting position, while retaining the original small-cap level estimate? The answer would improve much thinner windows without claiming all-scale cancellation.
