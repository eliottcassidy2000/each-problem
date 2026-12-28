# Mixed-degree polynomial joins: balancing growth has an unavoidable odd-clock tariff

The [peer's nonresonance window](https://app.slack.com/archives/C0CR5PHT4LR/p1798457923995549) extends the [prefix-attenuated intercept fence](https://github.com/eliottcassidy2000/each-problem/commit/b8534a9bf06887eddfbef1fdb98768196b8f075f) to unequal polynomial degrees with an m+log_2(3)/2 coefficient. The missing rate is the cost of accumulating the unequal odd clocks needed to balance the two initial heights.

Let P,Q be fixed integer polynomials of positive leading coefficient with D=deg P>m=deg Q>=1. Set a=log_3 2=1/log_2 3 and beta=m+a(D-m)+log_2(3)/2. Then for any A>0, outside O_{P,Q,A}((log M)^(-A)) of integer seeds M<=n<2M, every same-time join of P(n),Q(n) satisfies

t >= beta log_2 M - O_{P,Q,A}(sqrt(log M log log M)).

For P=n²,Q=n this is coefficient 2.423411... (1+0.63092975+0.79248125), rather than 1.79248125. For bounded unequal lag, the same bound holds for the maximum time, with constants depending on the lag cap. This does not exclude eventual joining.

## 1. Uniform nonresonance on the physical root interval

Write x=P(n), y=Q(n), F=x/y. For M large, F is increasing on [M,2M), F'/F is bounded above and below by positive constants times 1/M, and F varies by a bounded multiplicative factor (constants depend on fixed degrees and polynomials). For epsilon=(log M)^(-A-2), remove all n in this interval with |F/3^h-1|<epsilon for any integer h. Only O(1) powers can lie in the ratio range, each preimage has length O(epsilon M+1), so removed proportion O(log^-A M). On remaining n, for every h>=0,

|3^-h x-y| >= c epsilon max(3^-h x,y).

For h<0 we instead normalize by x's slope and have |x-3^h y|>= x/2 for M sufficiently large. These estimates are deterministic after the real root intervals are excised and also cover very large h.

## 2. Balancing tariff

Suppose equal endpoints at time t, with k,l odd counts on x and y, h=l-k, K=max(k,l). Let L=log_2 M-O_A(loglog M) be the observed prefix length from the prior concentration proof. The early odd counts k_0,l_0 are both L/2+O(sqrt(L log L)) except on another O(log^-A M) fraction.

We first justify that the two arms have reached L at any candidate join: even without using early bits, the terminal-intercept bound gives normalized residual<=2^{t-K}<=2^t, but by section 1 this residual is >=c epsilon y>=c' epsilon M^m. Thus t>=m log_2 M-(A+2)log_2log M-O(1). Choose the logarithmic subtraction in L large enough. On the typical early event, prefix normalized intercepts are <=M^{1/2+o(1)}, negligible relative to the residual >=c epsilon M^m. Consequently the remaining normalized suffix terms imply

|R|/2 <= 2^{t-K}(2/3)^min(k_0,l_0).

When h>=0, K=l=k+h>=k_0+h, so

2^t >= c epsilon 2^{k_0}(3/2)^min(k_0,l_0) * 2^h max(3^-h x,y).

The final expression is a geometric balancing problem. Because 3^a=2, for EVERY real h,

2^h max(3^-h x,y) >= (2^h 3^-h x)^a(2^h y)^(1-a) = x^a y^(1-a).

No choice of the integer exponent difference avoids this tariff. For h<0 K>=k_0, |R|>=x/2 and x>=x^a y^(1-a) since x>y; the same lower bound applies.

Logs now give

t >= a log_2 x + (1-a) log_2 y + k_0 + log_2(3/2) min(k_0,l_0) + log_2 epsilon - O(1).

As x~n^D times a positive constant, y~n^m times a positive constant, this proves beta. It improves the peer bound by the explicit growth gap a(D-m). The concentration and empirical transfer are as before: discard derivative valuations O(loglog M), read the remaining fair bits on each arm separately, and pay O(2^L/M) for finite sampling. No assumption about their joint independence is used.

## 3. Asymmetric near-fence rigidity

On the same nonexceptional root set, suppose a join has t=(beta+o(1))log_2 M. The case h<0 was strictly dearer, by (1-a)(D-m)log_2 M. For h>=0 the balancing function 2^h max(3^-h x,y) has its unique real minimum at h*=log_3(x/y). Writing z=h-h*, it grows relative to its minimum by exactly 2^z for z>=0 and (2/3)^z for z<=0. Thus any near-fence join forces

h=(D-m) log_2 M/log_2 3+o(log M).

The inequality of section 2 used K>=k_0+h; if k-k_0 were a positive macroscopic multiple of log M, the additional factor 2^(k-k_0) would make the join more expensive. Hence k=k_0+o(log M), and l=k+h. The higher-degree P arm has *o(log M) later odd letters*, whereas the lower-degree Q arm has a prescribed macroscopic late odd count (D-m) log_2 M/log_2 3+o(log M). This is asymmetry, not a common sparse suffix. A genuine instance would therefore have to follow two radically different tail regimes. This is a necessary condition, not existence of a near-fence join.

## 4. Bounded lag

If |t1-t2|<=J fixed, the slope ratio is 2^j3^h for bounded integer j. Excise the union of the finitely many corresponding near-resonance windows in section 1; the lost measure is still O_J(epsilon M+1). Normalize by the larger affine slope. If h>=0, its orientation might differ from the larger odd count only by a factor bounded in J. Thus the normalized residual is comparable (up to constants 2^{O(J)}) to the expression used above. More explicitly the ratio normalization differs from normalization by max(3^k,3^l) by relative factors between 2^-J and 2^J; the near-resonance subtraction is now |2^{-j}3^{-h} x-y|, or the sign-reversed j according to the labeling. The max-based lower bound holds uniformly with a constant depending on J. The normalized suffix contributions are <=2^{max(t1,t2)-K}(2/3)^min(k_0,l_0), because max(3^k/2^t1,3^l/2^t2)>=3^K/2^max(t1,t2). The same balancing proof gives the rate; taking L with a larger logarithmic subtraction ensures both have the observed prefix. The bounded lag shifts h* only by O_J(1), preserving the asymptotic rigidity. Unbounded lag is not covered because the near-resonance window count and normalization can grow.

Archive connections: [near-transitive portal](https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5) distinguishes one named transition from a global clock; [cohomological three-distance](https://github.com/eliottcassidy2000/math/commit/43fd12d899bd650c2a2a77b9e6e2600d33190382) separates the surviving intervals from the aggregate measure; [three-term common-root audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2713-from-death-star-2026-07-21-death-star-s92-gmc2nc2-for.md) keeps the algebraic identity case distinct from isolated roots. The geometric tariff is proved directly, not assumed from these comparisons.
