# Good-shell fractional coloring and a uniform exchange budget

Use r(L)=r_k(L), k>=3. On the density-one good dyadic shells of the [mesoscopic stability lemma](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), the k-AP hypergraph of every interval of length L in the shell has
```
χ_f([L]) = (1+o(1)) L/r(L).
```
More precisely, for all m,L the factor-one lower bound and upper bound (m+L-1)/r(m) hold. This gives an actual exchange inequality for every possible choice of released sites, rather than requiring those sites to look like an interval or a random set.

Proof: each independent set has at most r(L) sites, giving the lower bound by summing the fractional covering constraints. Choose a maximum k-AP-free B in [m]. Translate it by all L+m-1 shifts whose ambient intervals meet [L], then intersect with [L]. Each x in [L] is in exactly r(m) shifted sets (one for each b in B), so weights 1/r(m) give the upper bound. Equivalently, for every nonnegative weight vector w on [L] there is an AP-free C with
```
sum_(x in C) w_x >= [r(m)/(m+L-1)] sum_x w_x.
```
At a good shell with density of r(M)/M stable uniformly from L to 2^h' L for h' tending to infinity, take m=2^h' L. The ratio of the upper bound to L/r(L) tends to one. In particular this works with the cited quantitative estimate by taking octave margin h'<h/2-2 tending to infinity. The assertion is simultaneous for weights, subsets and all lengths within those shells. No modular wrapping or affine model is used.

## Actual extrema: free-site mass is charged at the right scale

Let A⊂[N] be k-AP-free, Δ=r(N)-|A|, and let I⊂[N] be an interval of length L. Remove all b=|A∩I| old sites there and an arbitrary set R outside. Let U_R⊂I be any set such that for every k-AP-free C⊂U_R, (A outside I minus R) ∪ C is k-AP-free. This hypothesis refers to the physical integer condition, not just residue compatibility. Then, deterministically and simultaneously for all such R,U_R,
```
|U_R| <= (m+L-1)(b+|R|+Δ)/r(m).
```
Apply the weighted translate inequality to 1_(U_R), then maximize in the ambient [N]. On the good shells this says |U_R|/L <= (1+o(1))(b+|R|+Δ)/r(L), with the optimal universal leading coefficient one (an isolated interval with all vertices released and its own maximum old set has equality at leading order).

For triples a concrete U_R is the sites in a central interval of length L which have no old blocker pair after deleting R from outside a padded bin: take b to count all old sites in a concentric bin including the interval and its 3L shield. No AP can use two central sites and one old site outside that bin, so the compatibility hypothesis holds. The same proof therefore applies with that larger b. In particular an arbitrary randomized deletion scheme chosen using the complete old set satisfies
```
sum_(x in I) P(x is released) / L
  <= (1+o(1))(b+E|R|+Δ)/r_3(L).
```
No independence of deletion events is required. Applied on bins where b and Δ are o(r_3(L)), this rules out releasing even a fixed positive fraction by any o(r_3(L))-size repair, including repairs that exploit loose cycles. It does **not** exclude many disconnected loose cycles, give a lower bound on the small-cover tail, or settle either signed mean. Unlike the [rainbow matching bound](https://github.com/eliottcassidy2000/each-problem/commit/3ff8a60e82b1f828a82bf57a95b80d96a16b20d7), this compares the whole usable interval population to cost without first prescribing an AP-free replacement.

Archive lenses: [first-order versus second-order tariff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12251-L12257), [pinned rather than volume-audited witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27815-L27821), [generated atoms versus abstract strip](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52033-L52039).
