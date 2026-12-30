# Every finite target bank can be blinded by a fixed-width-slack ladder

Source [S380 composite denominator disproof attempt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59783-L59794). A 187-point target bank selected the 14-multiple ladder, cutting the visible gap in half but doubling its unprotected endpoints. This is not merely a failure at one target bank: there is a universal aliasing law for *arbitrary finite real target banks*, even if they include previous exact gap witnesses.

## General scaled ladder law

Let n=2m>=6, r=m-1, and for integer d>=1 define V_d={1} union {d j:1<=j<=n-1,j!=r}; use d>=2 to maintain distinct speeds. Let A be the closed safe set for the n-2 inner speeds j at height 1/n on the x-circle. The [S373 exact chamber law](https://github.com/eliottcassidy2000/each-problem/commit/8f106d33d83f3d7ebc6e9cc820a96bf97642085f) describes A: 2 phi(r) positive chambers and phi(n) unit witnesses, with nonzero total length. Define u(n)=phi(n)-2*1_(r odd), the number of *isolated* unit witnesses. For r even no unit fraction is a chamber endpoint. For r odd exactly two are: the outer boundary equals a unit fraction only at J=r+2, hence 2a=-s mod r, giving a=(r-s)/2 and k=r or r+2. The inner boundary h=1/(2nr) cannot equal a k/n. This is the coincidence guard in S373. The outer speed 1 only restricts t to [1/n,1-1/n], and the inner condition is {dt} in A.

If d is a multiple of n, both outer endpoints are integral in the dt coordinate. Therefore every component of A occurs in exactly d(1-2/n) complete copies. No copy is clipped and no new boundary components arise (0 is not in A). Consequently:

* measure of the safe set = (1-2/n) |A|, independent of d;
* maximal gap width = maximal width of A divided by d;
* number of positive chambers = 2 phi(r) d(1-2/n);
* number of singleton witnesses = u(n) d(1-2/n);
* unprotected endpoint count = [4 phi(r)+u(n)] d(1-2/n).

For n=14 the inner set has four positive chambers and six isolated unit witnesses. By the earlier exact seven-ladder result, |A|=7/858, its maximum width is 5/1848, and its critical height is 2/23 (the latter follows from the S379 anchored maximum 2/23: inner speeds 1,2 cap the inner maximum by 1/3, and at d=7 any inner maximizing phase lifts within 1/14 of 1/2, keeping outer height >=3/7). To verify |A| from the earlier total safe measure 1/143, divide by (1-2/14)=6/7. Thus at d=14z the safe measure is 1/143, largest gap 5/(25872z), and unprotected endpoints 168z. The true critical radius is always 2/23: the inner set caps it, and any maximizing inner phase x can be lifted to a time within 1/(2d) of 1/2, so outer speed 1 has height at least (d-1)/(2d)>2/23. The critical radius stays strictly away from the threshold even as the maximum width tends to zero.

## Universal finite-bank obstruction

Given any finite set of real targets t_1,...,t_M (mod 1), take the n-scaled vector (n t_i mod 1). Partition the M-dimensional unit torus into Q^M half-open cubes of side 1/Q, for an integer Q>n. Among the Q^M+1 points j(n t_i) mod 1, 0<=j<=Q^M, two lie in the same cube. Subtract their indices: some 1<=k<=Q^M has ||kn t_i||<1/Q<1/n for every i. Set d=kn. Speed d occurs in V_d because r>=2. Thus *every target is strictly protected by just this one runner*. Nevertheless the exact safe chamber law holds unchanged and gives positive measure. This conclusion applies to arbitrary real targets, not just rational or finitely many prescribed denominator layers.

The choice of multiples d can be made arbitrarily large. For example, apply the same construction to D n t_i, for any positive integer D, and set d=D n k. The same family therefore achieves simultaneously:
- any finite target bank entirely protected;
- arbitrarily small maximal complement width;
- unbounded number of unprotected endpoints;
- a constant positive safe measure (and at n=14 a constant height excess).

The explicit scale d<=D n (n+1)^M is merely a sufficient budget; it is not a lower bound on necessary scale. A fixed finite bank of arbitrary irrational or rational time samples, even together with a maximum width tolerance, cannot distinguish this family from a hypothetical counterexample. This qualifies a target-bank search, not the Lonely Runner conjecture itself. Adaptive tests that depend on d or require uniform positive safe measure can defeat the construction.

## Arithmetic reconciliation

At n=14,d=7, S373 gave 24 positive chambers, 36 singleton witnesses, 84 unprotected endpoints and gap 5/12936. At d=14, the formula doubles both component counts and halves width to 5/25872, precisely S380's result, with 168 unprotected endpoints. The archive's new higher-denominator leak points are scaled copies of the original marked inner chamber boundaries, not evidence of improving critical height.
