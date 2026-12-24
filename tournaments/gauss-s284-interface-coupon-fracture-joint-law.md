# Interface shattering and chain fracture: an exact joint law

**Status:** all-order joint histogram and asymptotic independence for a specified marked newborn interface with uniform independent arcs. Extends the [S284 signature-run grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/extension/PROOF.md). Does not classify unmarked children or prove intrinsic maximum VC width for random tournaments.

Fix an old tournament with n vertices and chain-core rank b (its old homogeneous graph is a disjoint path forest). Introduce k marked newborns with q=2^k possible signatures. Old vertex signatures are independent uniform q-letter choices. Let M count missing signatures on old vertices and Y count surviving old homogeneous edges; put m=n−b.

## Exact mixed factorial transform

For 0<=r<=q,

 E[(M)_r z^Y] = (q)_r (q−r)^b (z+q−r−1)^m / q^n.

Here (x)_r is the falling factorial; for r=q and n>0 take the value zero. In particular the full joint generating function is the sum of these terms times (s−1)^r/r!, giving E[s^M z^Y]. The marginal Y is Binomial(m,1/q), as in the source.

Proof: choose an ordered r-tuple of missing signatures. The remaining q−r signatures are available at every old vertex. For each chain choose its first letter in q−r ways; at every subsequent vertex the previous letter contributes weight z and each of the q−r−1 alternatives contributes one. Multiply over b chains and m transitions, sum over the ordered missing set, and divide by q^n. No independence between occupancy and transition counts was assumed.

For example, the probability of full external shattering and exactly y old homogeneous survivors is

 binom(m,y) q^-n sum_{r=0}^q (-1)^r binom(q,r)(q−r)^b(q−r−1)^(m−y),

interpreting the r=q term as zero. This is valid for any chain allocation; only the forest rank matters for the joint histogram.

## Coupon interface scale and asymptotic independence

Let q tend to infinity along powers of two, n=q(log q+c+o(1)) for fixed real c, and lambda=m/q. Then the number of missing signatures tends to Poisson(e^(-c)). In addition:

- if lambda tends to a finite L>=0, (M,Y) tends jointly to independent Poisson(e^(-c)) and Poisson(L);
- if lambda tends to infinity, (M,(Y−lambda)/sqrt(lambda)) tends jointly to independent Poisson(e^(-c)) and standard normal.

For fixed r<q, divide the mixed transform into

 (q)_r(1−r/q)^n · [1+(z−1)/(q−r)]^m.

The first factor tends to e^(-cr). For the finite-lambda case z=e^(it) gives the Poisson characteristic function from the second. For growing lambda set z=e^(it/sqrt(lambda)) and center by exp(−it sqrt(lambda)); the standard binomial expansion gives exp(−t²/2). The r-shift changes m/(q−r) from lambda by O_r(log(q)/q)=o(1), hence changes neither limit. Uniformly in r<=q, the first factor is bounded by exp(Cr), since (q)_r<=q^r and (1−r/q)^n<=exp(−rn/q). The bracket is the characteristic function of a binomial and has modulus <=1. Thus the factorial expansion with (s−1)^r/r!, at |s|=1, admits a summable dominating series. Joint characteristic functions converge to the product of the stated marginal limits. This proves independence, not just zero covariance.

The child core rank is n+k−Y with probability tending to one: the source's union bound for any homogeneous pair involving a newborn is (nk+binom(k,2))/2^(n+k−2). No other old pair can become homogeneous. Consequently these limits also hold for the child rank deficit.

When b stays bounded, lambda=log q+c+o(1). Conditional on the specified boundary seeing **all q signatures**, the number of residual old pairs still has the same centered Gaussian law. Full shattering has limiting probability exp(−exp(−c)), whereas the nontrivial complete-fracture window is at the substantially larger alphabet scale q of order n (full fracture with high probability when q/n tends to infinity). At n=q log q a successful full interface still carries approximately log q old-pair contacts, with sqrt(log q) fluctuations. Perfect interface coverage and complete compression fracture are not the same event. At the algebraic first possible size n=q, full shattering forces Y=0, but is a rare event for random signatures; this is distinct from the coupon window.

## Controls and lateral archive

1,524 exact falling-factorial/histogram comparisons on all q-letter words through length7, q=2,3,4, for every forest cut pattern, evaluated at z=2. The theorem and limits follow from the exact algebra, not a numerical threshold.

- [S217](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S217.md): low-run padding scarcity distinguishes transitions from actual word coverage.
- [S199](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S199.md): source-pair occupancy is distinct from inverse feasibility; here full signature occupancy and transition survival are simultaneously visible.
- [S191](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S191.md): a ternary fan needs retained physical ports; our distinct boundary labels are the exact observation alphabet.
- [Peer named skew histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a): conditioning a cyclic word on a parity sector preserves low factorial moments. In the present open-forest word, conditioning on a fixed missing-label bank shifts the alphabet instead; the mixed factorial transform is exact and shows when that shift becomes asymptotically negligible.

Next: count the probability of some boundary of k vertices shattering the complement, not merely the specified marked newborn boundary. Dependence between different candidate boundaries is the missing ingredient.
