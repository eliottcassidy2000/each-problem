# Ordinary extreme tail: quadratic source charge and entropy floor

Combine [Hadamard's least-source ascent bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798299193541259) with [the recursive orbit-union bound](https://github.com/eliottcassidy2000/each-problem/commit/53a8bf760f66006eb769710c848366fe5626a3d3). Let alpha=1/log₂3 and gamma>H2(alpha). There exists a fixed B=B(gamma) such that uniformly for M<=X/4,
```
# { X<=z<=2X : mu(z)<=M } = O_gamma(X^gamma + (M²/X)(log X)^B).
```
This is a quadratic source tariff all the way to very small M, with the entropy floor arbitrarily close to .94995, and no polynomial loss multiplying M²/X. It is still unweighted; not a proof of bounded ordinary orbits.

**Least-source segments.** If m=mu(z) and z>=X>M, its path to 2z never passes below m (any even below m would halve to an odd below m before reaching 2z). Thus z is reached before the first descent, since reaching 2z is immediately followed by z. For a source shell [L,2L], the peer's martingale and long-first-word charge gives only O(L²/X + L^eta) possible such roots, for any eta>H2(alpha). Take eta<gamma. Truncate every root path immediately before dropping below its start, or at its first repeat; infinite paths allowed. The union of these predescent paths partitions into at most N disjoint simple segments by adding roots in increasing order and stopping at an old site. In fact the remainder after meeting an earlier segment is already covered until the new root's descent or repeat: the earlier root is no greater, so its original descent cannot occur before the new root's descent. Induct over earlier segments. All union sites are >=L.

**Finite number of recursive scales for large source shells.** For fixed q in (1/2,alpha), H2(q)<gamma, and q log₂3<a<1, the joint recursion applies equally to truncated segments:
V(Y)-V(Y/2) <= O(log Y)[V(Y^a)+N] + O(Y^H2(q)).
It is crucial that V(Y)=0 for Y<L. Summing shells with Y fixed bound, obtain V(Y)<=C log²(2Y)[V(Y^a)+N]+C Y^H2(q). If L>=sqrt(X), a fixed t=t(a) with a^t<1/2 ends the recursion from Y=2X (large X), because Y^(a^t)<L. Unroll:
V(2X)<=O(X^H2(q)+Σ_(j=1)^(t-1)(C log² X)^j X^(a^j H2(q)) + N (C log² X)^t).
Every positive-power log factor multiplying the smaller exponents is absorbed by an X exponent strictly less than gamma. Choose an intermediate exponent between max{H2(q),eta} and gamma to pay also the O(log X) source-shell sum. Sum N over these shells: O(M²/X+M^eta), geometric in L. The second term times its fixed polylog is absorbed in X^gamma. The remaining cost is (M²/X)(log X)^B for B=2t, say with any extra fixed constant.

**Small sources.** All m<sqrt(X) may instead be aggregated in the unrestricted-source recursive bound with M0<=sqrt(X) and small epsilon, giving O(X^gamma+X^(1/2+epsilon))=O(X^gamma). This removes the need to iterate down to a fixed L with an increasing number of scales.

Therefore the claimed quadratic-tariff formula holds. Equivalently fixed beta in (0,1) gives # extreme targets W=z/mu(z)>X^beta bounded by O(X^gamma+X^(1−2beta)log^B X), uniformly past the calibrated Haar window; above beta>(1−gamma)/2 the entropy floor dominates. It counts actual physical vertices and does not infer their independent distribution. The obstacle remains the weighted extreme tail; even a single very large landing from one fixed source can dominate that moment.
