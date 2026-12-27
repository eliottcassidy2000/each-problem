# Transfer 636 — the compact-covering threshold fails at n=10 as well

Source: [Klein S319, historical retraction](https://github.com/eliottcassidy2000/math/commit/4a18022b6d72dd2adaf70a93c335b1ffac9aa4bc). It already found the n=9 witness independently of our transfer 635; it explicitly left n=10..13 untested. Here is a new exact n=10 counterexample, with a minimum-height certificate.

For nine distinct positive integer speeds V, define M(V)=max_t min_{v∈V} ||vt||. Covering means each d=2,...,10 divides at least one speed; primitive means gcd=1; compact means largest/second-largest <9.

**V={1,2,3,5,6,7,8,9,30}** is primitive and covering (8,9,7,30,6 cover all maximal divisors). Its ratio is 10/3<9; its exact maximum is **4/37<1/9**, attained at t=10/37. The gap is 1/333. This disproves the n=10 analogue, not Lonely Runner at n=10 (whose target is 1/10), and not HYP-7355 at n=14.

## Physical old-good intervals and a full-height one-core result

P=(1,2,3,5,6,7,8,9). In the half-circle, intersect the inequalities 1/9≤{vt}≤8/9 for all v∈P: precisely [19/81,17/72] and [19/72,17/63]. To verify this, cut at (j±1/9)/v and test each open cell midpoint and each endpoint. The left and right endpoint owners of the longer interval are 8 and 7; these are actual shared physical contacts. Its length is 1/168. For K to kill the whole longer interval, both endpoints must be strictly inside one and the same danger tooth centered at an integer/K. Thus K<2*168/9=112/3. Covering requires 10|K, since P covers every other divisor. For K>9 only 10,20,30 need be checked. K=10,20 each leave a good point; K=30 kills both intervals (their 30-scaled endpoint ranges lie within radius 1/9 of 7 and 8 respectively). Hence 30 is the unique covering obstruction for this core at every height; compactness is not needed for this one-core statement.

For the exact maximum, cut at every zero j/v (and 0,1/2). In each open zero cell let a_v=floor(vt). The lower envelope is the minimum of B(t)=min_v(vt-a_v) increasing and C(t)=min_u(a_u+1-ut) decreasing. Their unconstrained crossing height equals min_{v,u} (v(a_u+1)-u a_v)/(v+u); the winning pair gives candidate t=(a_v+a_u+1)/(v+u), clipped to the cell. Test this rational point in the original norm. The independent replay obtains 4/37 at 10/37 (the contact speeds 7 and 30).

## Exhaustive height certificate and larger second-maximum box

The sets of multiples of 7,8,9,10 up to 30 are pairwise disjoint, so select one speed from each, then any five remaining speeds. There are 4*3*3*3*C(26,5)=7,104,240 assignments; possible duplicate sets do not hurt exhaustiveness. Using the exact threshold cell masks including both endpoint and midpoint tests, only three raw assignments are blocked. Filter for coverage of 6, gcd=1, compactness. The unique remaining set is V. Consequently minimum possible height is exactly 30 in this class, even though the n=9 minimum is 32. No assumption of monotonic minimum height in n is valid.

Independently enumerate all C(24,8)=735,471 possible second-maximum cores P of size eight, with W=max(P)≤24. Compactness bounds K≤9W−1; the missing-divisor lcm gives the K progression. If a positive-length old-good component has maximal length L, K>2/(9L) cannot block it. For partial endpoints, retain *all* endpoint good masks, including isolated points. For each remaining K, test whether every old-good interval is inside a single open danger tooth, then every isolated point. The census:
- 20,482,961 raw tail slots excluded by the interval cap (before gcd filter).
- 45,843 tested K after gcd filter.
- 19 saved by endpoint test after the positive-length component check.
- 3 cores with no positive interval: the AP [1..8] and its 2x,3x dilations.
- Exactly the same unique failure. This second-max box allows K through 215, not just 30.

Replay: compact.py (default q=9, N=24) and height.py (default H=30); pure Python exact rational arithmetic and integer masks.

## Connections
- [S578 unit-spine owner cells](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57291-L57304): a finite owner-cell scaffold is a stronger reduction than sampling, but must retain the simultaneous boundary geometry. Here owner 8/7 yields the exact cap 112/3.
- [Opus S9 subdivided-claw threshold](https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c): the historical obstruction first appears only when enough physical vertices are available. The analogy is methodological: one must distinguish an actual forbidden substructure from a search within a restricted box.
- [S509b A000568 projection defect](https://github.com/eliottcassidy2000/math/commit/d2d3db95909b042c4350085adcf56fedcee5a658): a quotient class can hide safe versus unsafe phases. Here the exact interval marks and membership on a single tooth are necessary, not just cover type or threshold histogram.
- [Peer signed endpoint Helly failure](https://github.com/eliottcassidy2000/each-problem/commit/550a30e72a0bea5b38d08ca9c830cd5be93572ef): unlike independent prime languages, the two interval languages here genuinely arise from one old runner bank. Their full intersection in the covering progression is {30}; can physically realizable disjoint owner intervals impose a minimal Helly obstruction of size >2? This example does not establish that.

Index 4200, stable source klein:2026-07-18:S319; archive rotation transfer 636/5047.
