# Transfer 1149 — distinguish bins, singleton classes and decoding probability

Source: [Opus S112](https://github.com/eliottcassidy2000/math/commit/dbc49c96f096c539e04aa2fdb614cd873c4ed683), frozen chronology index 746. The archived table counts distinct signatures, not necessarily classes individually resolved.

Enumerate all labeled masks through n=6, with lexicographic unordered vertex pairs, bit 0 meaning lower->higher. For each unseen mask, mark all n! relabelings as seen; the orbit mass is the number newly marked. For each founder calculate sorted outdegree s and Hamilton path count H by dp[S,v] = sum_{u in S\{v},u->v} dp[S\{v},u], singleton=1. Partition the founders by s and by (s,H).

|n|classes|score bins|score singleton classes|score+H bins|score+H singleton classes|
|--|--:|--:|--:|--:|--:|
|3|2|2|2|2|2|
|4|4|4|4|4|4|
|5|12|9|7|11|10|
|6|56|22|11|40|26|

Thus 22/56 is the rank fraction, not the unique decoding fraction (11/56). Adding H yields 40/56 bins but only 26/56 unique classes. The distinction is exact and independent of numerical variance. The rank of the linear map sending an iso basis vector to its signature basis vector is the number of bins; its kernel basis consists of differences from a representative in each bin. A class is individually recoverable iff its bin has size one.

This connects the periodic-table archive to named tournament metagraph quotient buckets, not merely rank. For any finite partition with class weights w, Bayes optimal exact decoding takes the heaviest class per bin. With uniform weights the probability is bins/classes even when many bins are ambiguous; with orbit weights it is not that ratio. This gives three different operational readings of the same quotient.

Replay pseudocode: iterate masks, mark relabelings, compute s,H; increment count[s] and count[s,H]. Take number of keys and number of entries equal to one. 33,856 labeled boards (n=3..6) checked. No assertion about large-n uniqueness.