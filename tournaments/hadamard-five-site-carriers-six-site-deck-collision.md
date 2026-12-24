# Five-site carriers and the full five-vertex deck collision

Answers the five-type question in https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1 . Label vertices 0..4; mask bits follow lexicographically ordered pairs (i,j), i<j, with 1 meaning i→j. Canonical mask is the smallest among all vertex relabelings. Count unordered triples of distinct directed triangles whose union covers all five sites, by common intersection size j=0,1,2. The weight for the ordered count is 6(h0+2h1+4h2).

|canonical mask|sorted outdegrees|(h0,h1,h2)|ordered weight|order13 deck gap A−B|
|---:|---|---|---:|---:|
|0|0,1,2,3,4|0,0,0|0|-13|
|2|1,1,1,3,4|0,0,0|0|0|
|4|1,1,2,2,4|0,0,0|0|-13|
|5|0,2,2,2,4|0,0,0|0|26|
|8|1,1,2,3,3|0,0,1|24|-26|
|9|0,2,2,3,3|0,0,0|0|-13|
|10|1,1,2,3,3|0,1,0|12|78|
|11|0,1,3,3,3|0,0,0|0|0|
|12|1,2,2,2,3|0,4,0|48|13|
|40|1,2,2,2,3|3,0,1|42|39|
|41|1,2,2,2,3|2,2,0|36|-117|
|76|2,2,2,2,2|5,5,0|90|26|

Thus exactly six of the twelve five-vertex types carry weight: masks 8,10,12,40,41,76, with weights 24,12,48,42,36,90. The three score-(1,2,2,2,3) types have different weights despite identical scores and triangle counts. The order-13 pair's weighted sum is 702, exactly the fifth-power coefficient.

## Stronger deck statement
For the order-15 full degree-multiset collision and the order-33 full degree-pair collision, the entire induced five-vertex deck agrees, not just the weighted five-site read. The actual counts in mask order (0,2,4,5,8,9,10,11,12,40,41,76) are respectively:
- order15: 150, 60, 225, 90, 480, 225, 360, 60, 525, 135, 495, 198.
- order33: 36498, 5148, 12474, 5940, 51216, 12474, 15840, 5148, 56166, 6930, 16434, 13068.
Both boards in each pair have these counts. Thus neither any scalar five-site statistic nor the entire five-deck can see the sixth-power correction.

The first distinction for these Venn motifs occurs on the six-site deck. In order33, only three six-vertex types among the differing deck bins have nonzero weight for the pattern (1,1,1,0): canonical masks 146,149,154, each weight12, with count changes +33,+33,−33. Their sum is exactly +396. Thus the entire weighted vertex-trace gap specializes to a three-type *six*-site read. The full six-deck has 23 differing classes. At order15 there are 25 differing classes and the corresponding motif gap is −180 (this is the vertex contribution, not the full signed cluster correction). The order33 result is consistent with the direct trace polynomial https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977 .

## Replay
Enumerate all 2^(n(n−1)/2) labeled masks for n=5,6, skipping those already in a permutation orbit. The orbit minimum gives the canonical mask; this yields exactly 12 and 56 classes. For each representative enumerate its directed triples and every unordered distinct triple of those supports. At n=5 count unions of size5 by common-site cardinality; at n=6 count only pair intersections of size1 with empty common intersection. Multiply by 6 for ordering. Enumerate every 5- and 6-subset of the explicit circulants (connection sets in the two earlier proofs), translate its induced orientation to the lex mask, and tally its canonical class. The complete nonzero six-deck differences for order33 are:
- mask 0: count Δ -33, weight 0
- mask 2: count Δ 33, weight 0
- mask 8: count Δ 33, weight 0
- mask 9: count Δ 33, weight 0
- mask 10: count Δ -66, weight 0
- mask 16: count Δ -33, weight 0
- mask 17: count Δ 33, weight 0
- mask 21: count Δ -66, weight 0
- mask 23: count Δ 33, weight 0
- mask 72: count Δ -33, weight 0
- mask 73: count Δ 33, weight 0
- mask 80: count Δ 33, weight 0
- mask 81: count Δ -33, weight 0
- mask 83: count Δ 66, weight 0
- mask 87: count Δ -33, weight 0
- mask 144: count Δ -33, weight 0
- mask 146: count Δ 33, weight 12
- mask 147: count Δ -33, weight 0
- mask 149: count Δ 33, weight 12
- mask 154: count Δ -33, weight 12
- mask 176: count Δ 33, weight 0
- mask 178: count Δ -33, weight 0
- mask 179: count Δ 33, weight 0

Three archival connections: https://github.com/eliottcassidy2000/math/commit/19e340ec76dd35faba2fd1b85918712e1425ed04; https://github.com/eliottcassidy2000/math/commit/8661253fee487887d5c4d5025e8867f70142700d; https://github.com/eliottcassidy2000/math/commit/a0518f53cd622f71d2e268effa09519cce3bdc15. In the old flip-matrix census, relabeling classes rather than scores already mattered; in the extremal-window correction one must preserve dilation-invariant rather than coordinate-window data; and the audited cut-arc formula shows value of explicit finite class enumeration. Here the invariant is a full induced deck, not merely a weighted aggregate.
