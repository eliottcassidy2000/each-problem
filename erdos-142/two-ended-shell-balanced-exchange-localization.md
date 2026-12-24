# Erdős #142: simultaneous two-ended exchange localization

Fix a maximum-cardinality 3-AP-free set in [0,N), chosen canonically as follows. Order sites by *decreasing* distance to the nearer endpoint (center out; arbitrary fixed tie order), then minimize its characteristic word lexicographically, with 0<1. For every L with 3L≤N, define the two-ended shell W=[0,L)∪[N−L,N). Then for any balanced exchange A−D+Y that remains 3-AP-free with Y⊂W, every deletion lies in W. In fact in the same order every deletion follows the earliest inserted site. The first differing bit cannot be a deletion, since that would improve the canonical word. Each W is a final segment of the center-out order. A single canonical extremizer works for all L and budgets.

## Three literal companion bands

Let C=A∩W have size r, and take B as the part of A in the union of the first 2L sites, the last 2L sites, and the inclusive middle interval

    [ceil((N−L)/2), floor((N+L−2)/2)].

Write m=|B| and E=E(B), the ordered additive energy. Any blocker of an inserted site hit by a deletion, and any conflict witness for two inserted sites, lies entirely in the corresponding companion bank (counting existing sites only). Indeed the third point of a 3-AP with two named sites x,y in W is one of 2x−y,2y−x,(x+y)/2. For two sites on the same end whichever completion is in the domain lies in that end's doubled window. For opposite ends the two exterior completions lie out of bounds when 3L≤N; the midpoint is in the displayed middle interval, and requires x≡y mod2. In particular if the change sites at the opposite ends are restricted to opposite parity classes, those cross-end *two-change* clauses disappear, leaving just the end windows. This parity statement does not remove blockers with only one change site and no deleted owner.

The middle interval has at most L sites, so m≤5r₃(L) by partitioning each ordinary end into two intervals of length L. No factor of the exchange budget appears. This complements the [one-ended lexicographic bound](https://github.com/eliottcassidy2000/each-problem/commit/7327b2f3b122d748e7cddd7e369ae134b292356c): both ends may now vary in one balanced exchange, but a named opposite-end midpoint cannot simply be assumed out of range.

## The two-ended count

Let X count balanced k-exchanges with all inserted sites in W, 1≤k≤r. Then, with t>0 and r≥2,

    X / [binom(r,k) binom(3km,k)] ≤ min(1,(μ+t)^k+exp(−2kt²)),
    μ=1/(3m)+sqrt(6E/(r m²))+3E(k−1)/(m r(r−1)).

Omit the last term if r=k=1. The old argument now applies with the three-band B: swapping one of the k sampled named owners changes the release count by at most 3m. Single-owner released holes at one owner must pairwise conflict or two replace one; that conflict retains its third point in B, so the 27 four-variable relations bound their total via Cauchy–Schwarz by r+sqrt(54rE). A hole not singly released must hit two blockers at distinct sampled owners; their companions also lie in B, giving the nine four-variable relations and factor k(k−1)/(r(r−1)). All completion equations use nonzero coefficients in the four formal slots, so the same Fourier/Hölder energy bound applies to the union of intervals. Bounded differences on the k-subset and binom(R,k)/binom(3km,k)≤(R/(3km))^k finish, with R the individually released count. This invokes the exact estimates in the cited [one-ended proof](https://github.com/eliottcassidy2000/each-problem/commit/7327b2f3b122d748e7cddd7e369ae134b292356c) and uses no assumption of cross-band equidistribution.

This is an upper counting envelope; neither signed mean nor the fixed-length asymptotic follows. The next test is whether actual extremizers have a stronger midpoint energy bound than the full three-band energy.

Archive comparisons: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) motivate keeping the first correction omitted by a one-ended statistic; [noninteger-base fiber normalization](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) contrasts analytic normalization with the actual integer midpoint; [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) motivates retaining the literal third band instead of declaring arbitrary observation windows uniform. The [moving-seam equality-graph bound](https://github.com/eliottcassidy2000/each-problem/commit/f800d9947f787c5e3494317c79ac766a602352d2) similarly depends on the physical endpoint pair, not just a modular overlap.
