# Transfer 2515 — a closed all-height AP-drop multiple-tail family

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49103. The archived exact small comparison slice had B={1,…,N−2}, new w=N(N−1), M=N/(N(N−1)+1). Here is an all-order proof, with a broader range and no census.

**Theorem.** For d≥2 and integer k≥1, set S={1,…,d−1,kd}. Then M(S)=h=k/(kd+1).

At t=h, base phases s h∈[h,(d−1)h]⊂[h,1−h] since dh<1, and kd·h=k−h, giving distance h. For upper bound suppose the base clearance is >h. The d circular points 0,t,…,(d−1)t have every gap >h because all their differences are base speeds. Write δ=1/d−h=1/[d(kd+1)]. Each sorted position differs from j/d by <(d−1)δ: the sum of positive excess above h across the d gaps is dδ, and subtract the nominal grid. For each directed arc from the i-th multiple it to the (i+1)-th multiple (0≤i≤d−2), its length t is a sum of j_i consecutive circular gaps. It belongs to [j_i h, j_i h+T], where T=1−dh=1/(kd+1) is the *total* excess above h. Because all gaps strictly exceed h, the endpoints are strict for a proper positive arc. Since T≤h when k≥1, these intervals have disjoint interiors for different j_i. Hence every j_i equals the same a∈{1,…,d−1}. The ranks of 0,t,…,(d−1)t are therefore i a mod d, all distinct, so gcd(a,d)=1. Further, when moving from i to i+1 in that rank order, the physical circle wraps precisely when the rank addition i a mod d + a wraps. The number of physical wraps from 0 through s steps is thus floor(sa/d), and frac(st)=(sa mod d)/d+sε for ε=t−a/d. 

If ε>0 choose s∈[1,d−1] with sa≡−1 mod d. As the actual phase equals (d−1)/d+sε without wrapping, its distance to 1 is 1/d−sε, which is >h by the base assumption. Thus ε<δ/s≤δ. If ε<0 choose sa≡1; its distance to 0 is 1/d+sε>h, so |ε|<δ. If ε=0 the killer is on the observer. In either other case the killer phase is ||kd t||=||kd ε||≤kd|ε|<kdδ=h. This contradicts whole-set strict clearance, proving equality. For d=2 the same proof uses the single base speed and a=1; no pair-crossing assumption required.

Taking d=N−1, k=N recovers the archived comparison line for every N≥3. In fact every k≥1 works. The formula is strictly increasing in k and tends to 1/(N−1); at a multiple-of-N added speed, k must itself be a multiple of N (since gcd(d,N)=1), so k=N is the unique smallest among all these multiples. No global q-covering minimization is asserted. This uses the literal ordered gaps, not merely a scalar approximate equidistribution bound.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d0996531c16708c7364d997d358908fbfe1c5445 — large-s covering escape: exact structured family can be separated from generic minimization
- https://github.com/eliottcassidy2000/math/commit/11b49814c792dda6e82fc5fad361bf41258578ec — hyperbola witness: active local slope preserves the marked margin
- https://github.com/eliottcassidy2000/math/commit/cf27af9c4c6675ed9900c7d5936095e4015f58b0 — two-adic revival: retaining the tail multiplier determines the actual boundary

Finite exact replay: all 190 pairs 2≤d≤20, d−1≤k≤d+8 satisfy the stated maximum by integer pair-crossing tests (the lower witness is explicit). For the possible 1/2 maximum, all speeds would be odd; in the d=2 case the killer is even, and for d≥3 the base contains speed 2.

An additional 210 small-k cases (3≤d≤22,1≤k<d−1) were replayed exactly, with no contrary pair-crossing witness; the rank-step argument above removes the earlier restriction k≥d−1 altogether.
