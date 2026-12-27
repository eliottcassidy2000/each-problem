# Endpoint labels do not remove the cross-shore shuffle: actual safety flags

For [the half-turn phase observer and shore-merge tariff](https://github.com/eliottcassidy2000/each-problem/commit/59535058c095a9b2207858f9fed0e7af9e5c58bb), prescribed flags lose a binomial shuffle. The original [S506 implementation](https://github.com/eliottcassidy2000/math/blob/57bb07dc9240e9772bd15bdf7e3dca3bc55e6071/04-computation/lrc_tournament_gauge_lab_s506.py) has two distinct physical flag definitions: origin-distance threshold and local adjacent clearance. Here both flags are genuinely computed from the coordinates, rather than set by fiat.

Set the observer at 0, N total vertices, threshold h=1/N. Let the literal half tags and each shore's internal order be retained. For generic phases x in (0,1), folded coordinates are y=2x on L and y=2x-1 on R. The marked half-turn tournament recovers the full folded order. A safety override erases the cross-shore comparisons.

## Exact binomial loss under actual origin-safe gates

Take N>4, a unsafe L-tagged nonobserver vertices and b safe R-tagged vertices, a+b=N-1. Choose *all* folded coordinates in the same tiny open interval (0,2h). For L, x=y/2<h, so every L vertex is genuinely origin-unsafe; for R, x=(1+y)/2, hence the circular origin distance is (1-y)/2>1/2-h>h. Every R vertex is genuinely origin-safe.

Assign folded coordinates in any shuffle of the two fixed named shore orders. Every one of the binom(a+b,a) shuffles is realizable and yields a different original marked phase tournament. The actual gated tournament, physical flags, half tags and internal shore orders are identical. The nearest clockwise origin endpoint label is always the first L vertex; the nearest counterclockwise origin endpoint label is the last R vertex. So retaining these literal named endpoints does not reduce the binomial ambiguity at all. For balanced panel sizes a,b, the worst-case zero-error binary information cost is ceil(log2 binom(a+b,a))=N-O(log N), and no sublinear second read can suffice.

If values are required fixed for both endpoints, force first L to be first overall and last R last overall at two fixed folded coordinate values in (0,2h); then all binom(a+b-2,a-1) remaining shuffles are feasible in the common intermediate interval. The resulting ambiguity is still linear in the balanced case.

## Local adjacent-clearance gates also retain exponentially many shuffles

Now use S506's `safe_phase_gate`, in which a vertex is safe precisely if both adjacent circular gaps are at least h. Take N=5m+1, m>=2. In addition to the observer, choose m named safe singleton vertices S_1,...,S_m and 2m ordered pairs of named unsafe vertices (U_{j,1},U_{j,2}), j=1,...,2m. All nonobserver vertices are L-tagged.

Place the first unsafe pair first and the last unsafe pair last, both in fixed internal order. Interleave the m safe singletons and the remaining 2m-2 pairs arbitrarily while preserving the S order and U-pair order. For each shuffle construct increasing phases inside (0,1/2) as follows:
- first phase epsilon, with epsilon=1/(100 N^2);
- each consecutive gap incident to a safe singleton is h+epsilon;
- every other consecutive gap is epsilon.

There are at most 2m gaps incident to safe vertices and at most N-1 total positive gaps from the origin. Thus the last phase is at most 2m/N+(N-1)epsilon < 1/2. The observer has a clockwise gap epsilon and is unsafe. Every safe singleton has two incident gaps h+epsilon and is safe. Every pair member has an internal gap epsilon and is unsafe. The final circular gap back to the observer exceeds 1/2 and does not change any flag.

The actual local-safe override board, both internal shore orders, every half tag, and the two literal origin-neighbor labels are fixed across every shuffle. Distinct shuffles change an original named phase comparison involving a safe singleton and an unsafe pair. Thus there are at least
```
C(3m-2,m)
```
possible original boards, requiring log2 C(3m-2,m) = (3 log2 3 - 2)m - O(log m) = 0.55097 N - O(log N) additional bits. This is a true lower bound for local-clearance flags computed from the entire phase configuration. It does not rely on arbitrary flag assignments.

Endpoint coordinate values can also be fixed in this example: choose the first phase epsilon and reserve an extra positive gap at a fixed position immediately before the last pair so that the final phase takes a fixed value in (2m/N+N epsilon,1/2). Increasing that gap preserves the safe status of any adjacent safe singleton, while both final pair members stay unsafe by their epsilon mutual gap.

## Scope of endpoint information

These results concern the marked observer's literal clockwise/counterclockwise neighbors and their endpoint coordinates, together with the full gated board and internal comparison panels. If every vertex's actual predecessor and successor are supplied, the original circular order is already encoded in those labels; if exact speeds and exact time are supplied, positions can be recomputed. Neither is a short extra observer-endpoint read. The construction is static geometry; it does not assert a particular integer-speed orbit visits all the configurations or settle LRC.

Archive bridge: [physical sharp source budget](https://github.com/eliottcassidy2000/each-problem/commit/912ab29ce8ea993c7912e82ec71c2e28c3a6d724) prices a joint carrier, and the [named run kernel versus scalar spectrum](https://github.com/eliottcassidy2000/each-problem/commit/75426779dc2508e0d29664aef9aadfbade374a1b) exhibits a related difference between scalar factorization and marked reconstruction. Here exact physical flags still lose linear information, so retaining a few genuine endpoint labels does not repair that loss.
