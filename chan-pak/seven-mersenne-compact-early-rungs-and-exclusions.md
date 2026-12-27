# Shorter early seven-Mersenne cards and the two exclusions

Following the [strong constant-fiber founder audit](https://github.com/eliottcassidy2000/each-problem/commit/d43aa68318b8a413ae965407d9887bd9193cb40e), these are independently checked strong boards at the next five rungs. Entries are bit masks of outgoing arcs; row and bit indexing start at zero.

| r | Path count | Order | Outgoing masks |
|---:|---:|---:|---|
|6|441|8|[86,120,162,229,12,17,52,115]|
|7|889|9|[430,156,464,68,233,142,163,8,250]|
|8|1785|9|[12,189,480,212,453,217,3,321,107]|
|9|3577|10|[510,504,338,756,288,388,688,532,200,311]|
|10|7161|10|[922,824,795,832,648,541,439,46,688,192]|

These are realizations of individual rungs, not smaller constant-fiber founders. Replay by the exact subset recurrence in the linked audit: counts at the full mask match the middle column, and from each singleton reachability closure gives the full mask.

For completeness, the first two rail terms 7 and 21 are genuinely absent, not just missing from this construction. By [Busch's lower bound for strong tournaments](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), every strong tournament on at least seven vertices has at least 25 Hamilton paths. The labeled subset-DP census through six vertices checked every 2^(n choose 2) board at each n: neither 7 nor 21 occurs and the maxima at n=1,…,6 are 1,1,3,5,15,45. In an arbitrary tournament the strong components are ordered, so the count factors as the product of their Hamilton counts. A product equal to 7 or 21 would require one strong component with count 7 or 21 (because it contains the prime factor 7), which was excluded. Thus all and only r≥3 occur on this rail. This does not address all counts divisible by 7.
