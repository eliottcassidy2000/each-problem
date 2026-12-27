# Fair Hamilton-path finding: the sharp 3/2 query constant

**Theorem.** For uniform labeled tournaments with independent fair arcs, the optimal zero-error expected number of orientation queries to find one directed Hamilton path is `3n/2 + O(1)`. Every finder costs at least `3n/2−2` in mean. A deterministic algorithm attains the upper bound while using at most `n log₂ n + O(n log log n)` queries on every input. This is a one-path certificate theorem, not a result about estimating the Hamilton-path count or attaining any particular count.

## Exact mixed-incidence accounting

An endpoint of an exposed arc is *mixed* if among the revealed incidences it has seen both an incoming and an outgoing arc. Discard repeated queries (they cannot help); an algorithm which performs them also satisfies the lower bound. Freeze the internal random seed for a zero-error randomized algorithm, or condition on the seed throughout. At termination every output path arc is revealed: otherwise reversing one unqueried path arc is compatible with the transcript and falsifies the output. In particular all n vertices have had a first touch for n≥2, and all n−2 internal path vertices are mixed.

Write Q for queries, J for incidences queried at vertices that were **already mixed** before the query, and Z∈{0,1,2} for output endpoints that are mixed at termination. The remaining `2Q−n−J` incidences are subsequent touches at a vertex with only one orientation type so far. Conditional on the prior transcript, each has probability exactly 1/2 of making the vertex mixed. This marginal statement does not require the two ends of a query to be conditionally independent. Summing these conditional expectations gives

    E Q = 3n/2 − 2 + E Z + (E J)/2.

Thus the proposed improvement below 1.5 is impossible for *any* zero-error algorithm, not merely for whole-path mergers.

There is also a high-probability lower bound. Stop after q queries if necessary, and let M be the number of vertices that have become mixed and A the number of subsequent, not-yet-mixed incidences. The increment of M−A/2 is a mean-zero variable of absolute value at most one, even when a query touches two unmixed vertices. Freeze both counts after normal termination. On the event Q≤q, we have A≤2q−n and M≥n−2. The bounded-increment martingale inequality therefore gives, for t=3n/2−2−q>0,

    Pr[Q≤q] ≤ exp(−t²/(2q)).

## Bounded-additive upper bound

Start with [Nemenyi's pair-first construction](https://github.com/eliottcassidy2000/each-problem/commit/6b7911eaf3ca18372f704834cde05d271487ebba), in the context of the [sorting reduction and earlier fair bound](https://github.com/eliottcassidy2000/each-problem/commit/01132c78cd962b1d95be493d4e7b2e1cff497db6). Put m=⌊n/2⌋, query m prescribed pair arcs, and start a path with one pair. Repeatedly try to append an unused pair by probing from the current tail to that pair's head. Stop this stage if **all** r currently unused pairs fail, or if 2n total probes have been made. These comparisons are fresh: previously probed unused pairs were only queried at their heads, and each appended pair supplies a new tail. The expected total stage cost is at most 2(m−1), by conditional geometric means.

The difference from the earlier upper bound is that terminal failure is charged at its actual size. An unused head h has only the known cross incidences h→t at previously rejected tails t. Insert h by scanning the old path **from the left** until h beats a path vertex, inserting immediately before it, or appending if h beats none. All known cross incidences are *favorable* to this search, so they cannot delay its first hit. Then insert its paired tail u **from the right**, until a path vertex beats u, or prepend. Its sole known cross incidence is now h→u, again favorable. The fallback never compares to any other unused pair. A singleton has no prior incidences and can use either scan. Conditional on the stage transcript and all completed insertions, each new vertex takes at most two fresh scan queries in expectation.

To obtain the stated worst-case bound, cap each scan after L=ceil(log₂(2+ceil(log₂ n))) unsuccessful fresh probes. Test the opposite endpoint if unknown, then bracket opposite outcomes and binary-search an adjacent transition (or use the endpoint when it already certifies insertion). This doesn't assume any monotonicity along the path. At most 1+ceil(log₂ n) more fresh probes are needed; reaching this fallback has conditional probability at most 2^-L. Thus every leftover vertex costs at most three in expectation and at most log₂ n+O(log log n) deterministically.

A stage with r unused pairs is visited at most once, and exhaustion there has conditional probability at most 2^-r. The expected cost for all pairs left by exhaustion is bounded by `6 sum_{r≥1} r·2^-r = 12`. The global-cap event means fewer than m−1 successes in 2n fresh fair trials (pad with dummy independent trials after early stops), so its probability is at most exp(−n/8) by the elementary binomial lower-tail bound. Charge at most 3n in conditional mean on that event. A possible singleton adds at most three. Including initial matching queries and the main stage gives the advertised bound. Small n are covered by direct insertion. The deterministic statement follows by adding 2n probes and at most n capped insertions.

## Exact finite means

For n=2,3,4,5,6 the optimal exact expected numbers are `1, 5/2, 4, 363/64, 1841/256`. Use a base-three partial-board digit per unordered pair: unknown / forward / reverse. If the revealed board contains a spanning directed path, return zero. Otherwise, for a partial board with u unknowns, minimize `2^u + C(S+)+C(S−)` over its unknown pairs; C is the integer total number of future probes over all fair completions, and S± set that digit. Terminal path checking is directed DFS with a visited bitset, using only revealed arcs. The n=6 replay fixes the first unordered pair by symmetry, visits 7,430,383 partial boards, and returns 235,648 over 32,768 full boards. The exact values for n=2,3,4 happen to attain the mixed-incidence lower bound; n=5,6 do not.

## Three historical lenses

- [Adversarial j-series offsets at the L=1 frame](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15299-L15306): the special frame must be charged separately. Here rare exhaustion at r remaining pairs costs O(r), not a global worst case.
- [Cyclotomic-factor mode/depth split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40725-L40733): separate the mark from the number of visits. Repeated pure incidences have a fixed completion rate; repeated mixed incidences carry no new progress.
- [Exact seesaw saturation ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67131-L67142): an identity reveals the residual terms missed by the raw bound. Here the two observable excesses are mixed output endpoints and already-mixed incidences. No homology claim is needed.
