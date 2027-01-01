# Transfer 2316 — a uniform moving-offset tail for the shell-full new-speed problem

## Source and advancement

Read [codex June20 S44, HYP-2670/T909](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53862-L53888). The source wants new-speed decay beyond the finite shell-full leader, not another finite window check. [Transfer 2315](https://github.com/eliottcassidy2000/each-problem/commit/ae3050ce6a141a2b4c57db92f2679c224fdfdbed) certifies the normalized shell-full tax frontier through60 and actual 2/5 tax on every fixed-affine two-outsider chart with sufficiently small offsets relative to its fast clock. Here we remove the *fixed affine chart premise*, uniformly over both arbitrary high outsiders.

Let F={0,1,2,4,8,u,v}, where u,v are distinct positive extras at most 60, neither equal to the four fixed powers. Let x,y be positive integer outsider speeds, y>x>max F. For the core F∪{x}, p_j denotes the missed-sector distribution; put P=p0+p1/7 and define normalized apex residual

    R(F;x,y)=[p0(F∪{x,y})−P]/p1,

when p1>0. We prove an explicit arbitrary-y tail and a uniform asymptotic bound in x; no requirement that y=kx+d for fixed k,d remains.

## 1. Previously verified uniform base constants

The 1,540 bases from transfer2315 have ideal independent-stranger single-miss mass
    p_inf=(6 p1(F)+2 p2(F))/7 >= p_* =233/1008.

For every ideal affine pair aY+f X, qY+e X with X,Y independent uniform, a>=q>=1 and ordered distinct positive speeds in the equal-slope case, the tax is at most
    L_* =24615/105868.
For a>q this is the exact computed upper bound of the general pair inequality (p1(F)+5p2(F))/(7(6p1(F)+2p2(F))); for equal slopes the exact all-offset maximum83387/946848 is still smaller. Both constants were independently audited for all bases. The base speed sum B is at most 1+2+4+8+59+60=134.

The same range-one test used in transfer2315 shows that for a target T>L_*, an actual affine chart
    x=qN+e, y=aN+f,
with N positive integer, satisfies R<=T (or the corresponding inequality without division) whenever
    N >= M_T (B+|e|+|f|),    M_T=ceil[14/((T−L_*) p_*)].
Indeed the ideal signed observer has mean <=−(T−L_*)p_inf and the two-torus error is <=14(B+|e|+|f|)/N. The observer on a sector word has range exactly 1: its three values are 0, −(1/7+T), and 1−(1/7+T).

## 2. Treat large apex ratios directly

Assume x>=10^6. A single independent-stranger comparison gives
    p1(F+x) >= p_*−14B/x >= (99/100) p_*.
This also proves positivity of the actual denominator. Moreover x>=100 B.

For the physical core F+x, the number c of merged single-miss intervals is at most the number of distinct wall cells, <=7(B+x). The standard sharp primitive oscillation gives
    |Δ| <= 6c/(49y).
Therefore for y>=K x,
    R <= (6/7)*(101/100)/[K*(99/100)*p_*].
Choosing K as the least integer at least (6/7)*(101/100)/[(99/100)*p_* T] makes this <=T. This handles *every* arbitrarily large ratio without needing a rational approximation.

## 3. Treat all bounded ratios by one rational approximation

For x<y<K x choose any integer Q>M_T. Dirichlet's elementary pigeonhole argument among Q+1 fractional parts of j*y/x gives integers 1<=q<=Q and a with |q*y/x−a|<=1/Q (the strict or weak form suffices). Divide by their gcd, retaining the bound. Since 1<y/x<K, and K is integer with Q>=2, we have q<=a<=Kq. Define
    N=nearest integer to x/q, e=x−qN, f=y−aN.
Then
    |e| <= q/2,
    |f| <= x/(qQ)+a/2,
    N >= x/q−1/2.
Here the first two offsets can have either sign. If a=q, reduction gives q=a=1, N=x, e=0, f=y−x>0, so the equal-slope chart condition is satisfied.

Consequently
    B+|e|+|f| <= 134+(K+1)q/2+x/(qQ).
The sufficient inequality from Section 1 holds for all q<=Q as soon as

    x >= Q [1/2+M_T(134+(K+1)Q/2)] / (1−M_T/Q).

Derivation: after replacing q by its worst allowed bound, it suffices that x*(1−M_T/Q)>= q[1/2+M_T(134+(K+1)q/2)], whose right side is increasing for positive q. Crucially the approximation may be entirely different for every actual pair x,y; there is no fixed finite collection of offsets being assumed. The bound handles all y>x because Section 2 covers the complementary ratios.

Take Q=ceil(3M_T/2). Exact rational substitution yields the following explicit sufficient heights x, all already >10^6. Each cutoff is rounded upward to an integer.

| Target T | M_T | K | Q | sufficient minimum x |
|---|---:|---:|---:|---:|
|2/5|362|10|543|1,840,153,424|
|1/3|601|12|902|9,742,157,817|
|3/10|898|13|1347|34,702,388,555|
|1/4|3463|16|5195|2,389,990,076,188|

The far-branch rational upper bounds respectively are 4848/12815, 808/2563, 9696/33319 and 606/2563, strictly below their targets.

This is a genuine infinite-tail statement, not a claim that the remaining bounded-height bank is presently computationally small. In particular the source's new-speed 1/3 decay holds eventually when just the final two outsider speeds are unbounded and the other six positive base speeds belong to the specified normalized bank.

## 4. A simpler uniform asymptotic statement

In fact for every x>=10^6 and all y>x,
    R(F;x,y) <= L_* + 796 x^(-1/3).

If y>=20x the large-ratio bound from Section 2 is below L_*. Otherwise choose Q=floor(x^(1/3)) and approximate with K=20 as in Section 3. Since x^(1/3)>=100, Q>=.99 x^(1/3), and N>=.99 x/q. Hence
    (B+|e|+|f|)/N
      <= (100/99)[134*x^(-2/3)+(21/2)*x^(-1/3)+(100/99)*x^(-1/3)]
      <13*x^(-1/3).
Use the range-one observer now at T=L_* (its ideal mean is nonpositive), and divide its actual mean bound by p1>=.99p_*. The multiplier is at most 14*13/(.99p_*)=2038400/2563<796. Therefore
    limsup_{x→∞} sup_{y>x} R(F;x,y) <= 24615/105868 < 1/4,
uniformly over the 1,540 bases F.

The O(x^(-1/3)) power arises from balancing the denominator size Q, the squared offset overhead Q²/x, and the simultaneous approximation remainder 1/Q. It is a sufficient quantitative bound, not a proof that this rate is optimal.

This removes the moving-ratio difficulty on a bounded two-extra shell-full base. It leaves genuinely unbounded earlier extras and the possibly enormous finite collar below the explicit cutoff, and does not assert the full Lonely Runner conjecture.

Independent audit verified the approximation reduction, nearest-integer offset control, all four exact threshold ceilings and strict far-ratio comparisons, and the uniform x^(-1/3) estimate. The sharp limiting constant is an upper bound, not a claimed exact limsup. No Lean replay.
