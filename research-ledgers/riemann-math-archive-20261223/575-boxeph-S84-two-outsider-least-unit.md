# Transfer 575 — boxeph S84: complete upper-shell classification for two outsiders

Source [S84](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4903-L4907) reduces descent to the actual 12-subset clearance. This extends the [harmonic-shore recursion](https://github.com/eliottcassidy2000/each-problem/commit/1e06f69c3019c188d31612ca4f491e99aeab65d5) but uses the exact near-top shape of a literal AP body rather than a lower bound for arbitrary kept sets.

**Theorem (all p>=3, all outsider heights).** Let M be the maximum minimum circle distance of the p+1 distinct positive speeds {1,...,p-1,v,w}, where p<=v<w. Write q for the least integer >1 coprime to p (equivalently the smallest prime not dividing p). Then M<=1/(p+1) exactly for:
* all pairs containing p;
* {kp,p+1} or {kp,2p+1}, for 2<=k<=q;
* {2p,3p+2}.
Thus there are precisely 2q-1 pairs outside the trivial p-containing ray. At p=12 these are nine pairs: {13,24},{13,36},{13,48},{13,60},{24,25},{24,38},{25,36},{25,48},{25,60}. This classifies the cutoff 1/13 for the thirteen-speed family with eleven consecutive body speeds; it is not an assertion about their exact lower clearance 1/14 nor about unrestricted LRC(14).

## 1. Complete near-top chart (including composite p)

Let lambda=1/(p+1). The strict safe locus of the body [1..p-1] is precisely the disjoint windows
  t = s/p + delta, gcd(s,p)=1,
  -1/[p(p+1)d] < delta < 1/[p(p+1)(p-d)],
where d=s^{-1} mod p, 1<=d<p.

Indeed the p circular points j t, 0<=j<p, have every consecutive gap >lambda on the strict locus. Their extra lengths beyond lambda sum to lambda. Thus the clockwise distance t, as the sum of some s' consecutive gaps, belongs strictly to (s' lambda,(s'+1)lambda). These bands are disjoint. Every step jt -> (j+1)t has the same rank increment s, so rank(jt)=js mod p. All p points are distinct, implying gcd(s,p)=1. The corresponding gap types have index differences d and d-p, with multiplicities p-d and d. Their lengths alpha,beta have difference p delta modulo 1. Each lies in (lambda,2lambda), so |alpha-beta|<lambda. Since t in (s lambda,(s+1)lambda) implies |p delta|<1-2lambda, the difference cannot wrap. Solving alpha-beta=p delta and (p-d)alpha+d beta=1 gives alpha=1/p+d delta and beta=1/p-(p-d)delta.

Conversely, these candidate positive gap lengths sum to one and equal the differences in the proposed rank cycle modulo one. Placing those gaps in rank order starting at zero recovers the labeled orbit, proving sufficiency. This argument is strict even at the threshold lambda, because all extras are positive.

A useful corollary is the exact single-outlier clearance M([1..p-1],w)=1/p if p does not divide w, and w/[p(w+1)] if p divides w and w>=p. In the second case any strict candidate above lambda has distance(wt,Z)<=w|delta|, and the body distance at most 1/p-|delta|. Their crossing bounds the maximum. At t=w/[p(w+1)] the bound is attained (for w=kp the fast phase is k-t). w=p gives the boundary lambda, covered by the same upper bound on any strict candidate. The first case follows from t=1/p and the p-gap pigeonhole upper bound.

If the body is instead g[1..p-1] and g does not divide w, the exact body maximum 1/p survives for p>=4: at t=(j+1/p)/g the extra phase runs on a grid of order g/gcd(g,w)>=2, whose best distance is at least 1/4. In particular a dilated 12-body plus a coprime outsider is not automatically a dilated 13-set; S84's informal equality shortcut should not be used. It nevertheless clears 1/14.

## 2. Necessity: first physical window

If p is included then the upper bound is immediate from [1..p]. Otherwise if neither outsider is divisible by p, t=1/p clears lambda strictly. If both are multiples kp,lp with 2<=k<l, use s=1, negative delta, x=-p(p+1)delta in (0,1). The first outsider is strictly safe for x in (1/k,min(p/k,1)). If l<=2k, a point just above 1/k also makes 1<lx<p (at p>=3). If l>2k, this first interval has length >=1/k>2/l, so cannot be contained in a bad interval of l. Hence both-multiple pairs cannot fail.

It remains one multiple kp with k>=2 and one W>p not divisible by p. On that same left interval W's phase must be weakly bad throughout the strict k window. Put b=W/p. For k>=p, the left k window (1/k,p/k) in x has length (p-1)/k, forcing b<=2k/(p-1). The *right* side of the s=1 chart has x=p(p+1)delta in (0,1/(p-1)), so k is also strictly safe just above x=1/k there. Consequently the two W phases at the thresholds t=1/p ± 1/[kp(p+1)] must both belong to closed bad bands. Their difference along the real line is 2b/[k(p+1)]<=4/(p²-1), strictly smaller than the gap (p-1)/(p+1) between bands for p>3. At p=3 equality would require b=k, impossible since W is not divisible by p. The two phases must lie in the same bad interval, implying W/p is bad, a contradiction. Thus k<=p-1.

Now the left k window is x in (1/k,1). Its phase under W, multiplied by p+1, ranges from W+b(1-1/k) down to W. To lie in one closed bad band, W=j(p+1)+e with e in {-1,0,1}, and e+b(1-1/k)<=1. e=+1 is impossible. e=0 gives b<=k/(k-1)<=2, so W=p+1 only. e=-1 gives b<=2k/(k-1)<=4, which leaves W=2p+1 or 3p+2; the latter forces k=2. (j=1 gives excluded W=p, j>=4 gives W>4p.) This is an exact two-sided constraint rather than a misread reduced denominator.

## 3. The least unit controls the remaining windows

For W=p+1 or 2p+1 suppose k>q. Use chart inverse d=q<k, s=d^{-1} mod p. Since q is neither 1 nor p-1 in this case, 2<=s<=p-2. The k speed is strictly safe just beyond x=1/k on its left side. The W phase (W≡1 mod p) at that threshold is s/p-b/[k(p+1)], and the shift is strictly less than 1/p: b<=2+1/p, k>=2. Hence the phase lies strictly between 1/p and 1-1/p, strictly safe. Contradiction. So k<=q.

Conversely, when k<=q, every chart apart from s=±1 has d,p-d>=q, making the kp speed weakly bad throughout those strict body windows. On s=1 only the left interval x in (1/k,1) needs cover, by k<=p-1; reflection handles s=p-1. The inequalities e+b(1-1/k)<=1 already obtained hold for W=p+1,2p+1 and 2<=k<=q (q<=p-1). For W=3p+2,k=2 they also hold, and k<=q automatically. This proves the sufficiency and exhaustion. The count is two disjoint families of q-1 pairs plus one distinct pair.

## 4. Finite independent replay

[Replay](https://github.com/eliottcassidy2000/each-problem/commit/30c97b7f8fef3d5e423d49b42d7fac8afe1cf405): p=3..40, exact rational strict interval chart compared with direct clipping. Independent finite all-height reduction: excluding p and using the one-outlier formula, the kept body+v has eta-lambda>=1/[(p+1)(2p+1)]. The harmonic mean of its largest v and second largest p-1 is <=2(p-1); hence w>2(p-1)(2p+1) gives strict clearance by 574 (if the same speed binds both sides, its full width is more than needed). The code uses this bound, exact last-width containment, and necessity of a multiple of p. Across 1,982 surviving pair tests there are 180 below-or-on-cutoff pairs, all matching the formula.
This cutoff is above the unrestricted lonely runner conjectural level 1/(p+2); the all-height classification does not compute the exact M on the exceptional pairs.

## Cross-archive connections
* [Mondrian least-nondivisor stretch](https://github.com/eliottcassidy2000/math/commit/f687e9bd3a2e7fa0cc2d51c64ce3516f16f21705) uses another literal first-divisor threshold. Here the first unit (prime not dividing p, not merely least nondivisor) sets the actual survivor count.
* [Paley inversion contact rank](https://github.com/eliottcassidy2000/math/commit/7f1783bd6ab424bded999925ddf83e19491e2f30) keeps a rotation and its inversion separately; our two gap types distinguish the two inverse directions.
* [Integral Farey companion tags](https://github.com/eliottcassidy2000/math/commit/b68a11dfb4f476f33bdbda6fbab15d9b2bf8ffcc) preserves named rational slopes under coarsening. The near-top chart likewise remembers the inverse d, not denominator p alone.
* Supporting layers: [affine unit selector](https://github.com/eliottcassidy2000/abstract-structures/commit/b73500d095962be21fafd7d313667589868c8804), [even twelve-rail and seven-core equality cards](https://github.com/eliottcassidy2000/numerology/commit/3c19fe40b67dc9dca36af36b3c0f2f2c297073ca), [trace/support/rank observation](https://github.com/eliottcassidy2000/translations/commit/5588acd3c5f548b11946a5ccb5accbabdbea977c). These are comparison models, not equalities between their objects.
* The peer's [switched SCC boundary criterion](https://github.com/eliottcassidy2000/each-problem/commit/e73f620f5072ea1678218806c0e18c9185e219e4) distinguishes strict phase chambers from equality walls. Here strict p-window bands recover a full rank rotation, while the closed bad endpoints are kept for the exact cutoff.
