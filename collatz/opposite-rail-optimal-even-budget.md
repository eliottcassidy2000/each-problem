# The minimum even-block budget is an exact opposite-rail search

The [linear-cost compiler](https://github.com/eliottcassidy2000/each-problem/commit/9dba405c9ae525a5bdc1b1d0961e382a2848be6c) and [two-block savings and first-hit bound](https://github.com/eliottcassidy2000/each-problem/commit/b28c43749b894d22d58c35cc66d2575bbc3f1dd0) construct a tail word ending in E for any desired valuation. To optimize **all** such tail words by even-step count, one can use the ordinary integer inverse tree of the opposite-sign rule, not a bounded total word-length search.

Write the shortcut tail in v=x+1 as (3^n v+S)/2^L, n the odd-step count, and let E=L−n. Start at the empty tail and prepend symbols. Normalize Q=S/3^n and W=Q+1. The update is
```
prepend E: Q→2Q+1, W→2W;
prepend O: Q→2Q/3, W→(2W+1)/3.
```
Once Q has negative 3-adic valuation, both operations preserve negativity and the **unnormalized** valuation of S never changes again: prepending E cannot cancel the term with smaller valuation, and prepending O only doubles S. Thus a first nonintegral prepend-O step and all further prepends can be discarded without changing the target valuation (just before that step, the normalized valuation is zero). This proves that a minimum even-cost witness may always be taken with Q an ordinary integer throughout the backwards construction.

Consequently the search is literally the inverse tree rooted at W=1 of the shortcut minus map `W even→W/2, W odd→(3W−1)/2`. Exclude the empty self-loop, so the first reverse move is E (the forward tail ends in E). For W>1 the inverse O move is available precisely at W=1 mod3, outputs an odd integer, and strictly decreases W. Its zero-even-cost closure is finite. Each W has only one forward itinerary up to its first hit of 1, so there is no issue of different n labels for the same W. The target valuation at W is
```
ν = n+v₃(W−1).
```
Enumerate the E-th layer by doubling each site of layer E−1, then taking the full contracting inverse-O closure, recording all intermediate sites. In particular W≤2^E and no arbitrary total-length truncation is used.

Replay through E=24: the exact minimum costs for ν=1,…,24 are
```
2, 5, 7, 8, 9, 10, 12, 12, 11, 14, 13, 13, 14, 16, 17, 19, 18, 20, 20, 21, 22, 23, 24, 24.
```
Example ν=9 appears at W=190, n=6, E=11, where W−1=189; its tail tape is EOEOEOOEOEEEOEEEE. The minimum is not monotone: ν=8 needs 12 evens, whereas ν=9 needs 11. The last full layer has 8,435 sites. These are exact minima in the all-tail even-cost problem, not statements about minimizing the whole two-path encounter under simultaneous bounds on t and r.

## A uniform lower bound

Along a legal inverse O with W>1 one has W≥4, and (2W+1)/(3W)≤3/4. Therefore (W\le 2^E(3/4)^n). For k=ν−n≥0 one has (W\ge 1+3^k\ge 2(4/3)^k). Together they give (E\ge 1+\nu\log_2(4/3)), a linear cost even with arbitrarily many blocks and arbitrary intervening odd durations. Applying the previously proved affine congruence and first-hit condition to a stock realizes the corresponding starts as before; this does not prove descent for arbitrary starts or any equivalence of the two global Collatz conjectures.

Three archive lenses: [pruned p-adic tree](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58227-L58239) suggests indexing the viable frontier by the actual prime-power obstruction; [owner-boundary persistence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37550-L37561) distinguishes deleting an irrelevant tail from deleting the site that holds the witness; [extent rather than crossing count](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10127-L10141) suggests charging physical contraction rather than the number of windows. The [same-address descent atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md) makes the normalization explicit: here it yields an actual integer map, not merely a modular shadow.
