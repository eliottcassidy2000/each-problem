# All 43 degree-ten weak cobipartite link cards admit one additive repair

Extend [our degree-nine/ten weak-card census](https://github.com/eliottcassidy2000/each-problem/commit/1c26c4e9298235bbaf78427a08ce078ee31d7fee) and [Parmenides' complete prism-free repair census](https://github.com/eliottcassidy2000/each-problem/commit/b74cae53e97526057b1b5f50da5f0772f5767831) to **every** weak-failing chosen-split degree-ten card, including all 33 prism-containing ones.

The exhaustive exact result is 53,907 bad named triangle-free precolors across 43 chosen-split graphs. Every bad precolor admits a single legal cross-shore edge addition that extends the apex under the weak clique-coverage rule; in fact each has at least two distinct cross-shore single repairs. No old mark must be removed in the local graph. The exterior-owner conflict graph's exact chromatic histogram across all locally repairing edges is
```
 owners:      1    2     3      4    5
 masks:      12  196 16148  37537  14
```
The twelve one-owner cases occur only on [1,2,12,20,24] and [1,6,10,18,28], six masks each. Thus outside these patterns, a single exterior common-mark owner cannot block all single repairs; the older prism-free bound of three owners does not extend to every card. This is an incidence/counting theorem with frozen old coverage; it is not an unconditional Erdős #151 proof.

|Canonical columns|bad masks|minimum cross repairs|owner histogram 1,2,3,4,5|
|---|---:|---:|---|
|0,0,1,2,4,8|4674|4|0,0,1260,3414,0|
|0,1,1,2,4,8|1098|5|0,0,156,942,0|
|0,1,2,3,4,8|221|6|0,0,0,221,0|
|1,1,1,2,4,8|192|6|0,0,12,180,0|
|1,1,2,2,4,8|232|6|0,0,12,220,0|
|1,1,2,3,4,8|39|7|0,0,0,39,0|
|1,1,2,4,6,8|31|7|0,0,0,31,0|
|1,2,3,3,4,8|19|8|0,0,0,19,0|
|1,2,3,4,8,12|17|8|0,0,0,17,0|
|0,1,2,4,8|2784|4|0,0,768,2016,0|
|0,1,2,4,24|672|5|0,0,96,576,0|
|0,1,2,12,20|143|6|0,0,0,143,0|
|1,1,2,4,8|672|5|0,0,96,576,0|
|1,1,2,4,24|140|6|0,0,12,128,0|
|1,1,2,12,20|33|7|0,0,0,33,0|
|1,2,3,4,8|143|6|0,0,0,143,0|
|1,2,3,4,24|33|7|0,0,0,33,0|
|1,2,4,8,16|29634|3|0,60,11322,18240,12|
|1,2,4,8,17|2646|4|0,0,474,2172,0|
|1,2,4,8,19|286|5|0,0,12,274,0|
|1,2,4,9,17|286|5|0,0,12,274,0|
|1,2,4,9,24|834|4|0,0,36,798,0|
|1,2,4,11,24|68|5|0,0,2,66,0|
|1,2,4,24,24|156|7|0,0,12,144,0|
|1,2,4,24,25|33|8|0,0,0,33,0|
|1,2,5,12,20|68|5|0,0,2,66,0|
|1,2,5,12,24|139|5|0,0,2,137,0|
|1,2,12,12,20|33|8|0,0,0,33,0|
|1,2,12,13,20|11|9|0,0,0,11,0|
|1,2,12,20,24|4818|2|6,30,870,3912,0|
|1,2,12,20,25|427|3|0,8,76,343,0|
|1,2,12,21,26|4|4|0,0,3,1,0|
|1,6,10,12,18|427|3|0,8,76,343,0|
|1,6,10,13,20|2|6|0,0,0,2,0|
|1,6,10,18,28|1674|2|6,90,552,1026,0|
|1,6,10,19,28|10|4|0,0,6,4,0|
|1,6,10,20,24|1144|3|0,0,256,888,0|
|1,6,10,20,26|22|7|0,0,0,22,0|
|3,5,6,9,18|4|4|0,0,3,1,0|
|3,5,9,14,18|10|4|0,0,6,4,0|
|3,5,10,20,24|2|10|0,0,0,0,2|
|3,5,10,20,25|10|5|0,0,4,6,0|
|3,5,10,22,25|16|4|0,0,10,6,0|

## Exact certification and replay

The proof uses the peer's fully exhaustive on/off dual search (not the earlier stop-at-first-obstruction test). Each bad mask is a triangle-free completion of a recorded cube, and every recorded cube completion is bad. For every distinct mask Q, test each legal unmarked edge e: if Q+e is triangle-free and an independent spoke set W covers every remaining maximal link clique, e is a repair. This is the same complete finite test used by the prism-free proof. The owner graph has one vertex per all-type repair; connect two when the union of their two endpoint pairs contains an edge of Q. Triangle-free exterior owners cover independent sets in this graph, so the exact minimum owner incidence number is its chromatic number. The existing peer construction realizes those owner incidences; it does not by itself guarantee all exterior clique coverage.

Replay: use the literal `weak(C,a,b)` exhaustive cube function and `repairs(a)` function in the linked Parmenides proof, changing only the inCross predicate from a fixed 5-shore to the actual chosen split:
```js
const inCross=i=>E[i][0]<a.a && E[i][1]>=a.a;
```
Replace the final input bank by the nine 4x6 columns and 34 5x5 columns listed above, and invoke `repairs({C,a,...weak(C,a,10-a)})` for each. (The first nine rows are a=4; the others a=5.) The named graph vertex count remains ten so the 1024-subset choices are unchanged. No search caps reached. All 43 bins were exclusively "single"; the total and owner histogram above are from the exact replay. We did not assume that every nonmaximal bad mark extends monotonically, which is false for the weaker coverage rule.

This closes the full local additive-repair classification at degree ten for chosen cobipartite links. The twelve one-owner cases are the first sharp exception to the three-owner pattern. At the ambient graph level, a blocked addition might be rescued by moving old exterior marks, but that requires an actual coverage-preserving exterior argument. Arbitrary non-cobipartite links, higher degree, and the unrestricted Erdős question remain open.
