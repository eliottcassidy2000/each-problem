# Transfer 1062 — actual reachability width and physical escape of Hamilton-gradient plateaus

Pinned [Kind-Pasteur March 22 S20ai](https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a), index 798/raw799. Work on the ordinary simple single-arc reversal metagraph of tournament isomorphism classes, not the marked tiling metagraph. H is the number of directed spanning paths.

## Distinguish level width, poset width, paths, and plateaus

Orient an edge from i to j iff H(i)<H(j); delete neutral edges. This is a DAG by construction (so zero decreasing edges in increasing-H index order is tautological). Its transitive closure defines a poset. The largest H-level is an antichain but need not be a *maximum* antichain. A strict sink need not be a trap under neutral moves. A plateau is a connected component of the same-H edges; contract each for the nondecreasing DAG.

Independent census through n=7:

| n | classes | simple edges | H levels | largest H level | true poset width | strict paths from H=1 to global max | longest strict path to max |
|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|1|2|1|1|1|1|
|4|4|5|3|2|2|3|2|
|5|12|30|7|3|3|99|6|
|6|56|290|19|6|**9**|292510|15|
|7|456|4086|77|15|**35**|15448542053450|38|

At n=7 a longest strict path from the transitive class to any endpoint has 39 edges. Every such quotient path lifts to a literal sequence of labeled arc flips, because the flip multiplicity is positive from *each* representative of a class. As 39>binom(7,2)=21, every lift must reverse some named comparison more than once while H is strictly increasing. H is not a grade of a no-revisit edge set. Source S20ai's 15-edge longest chain at n=6 cannot visit all 19 H levels as its prose claimed.

## Exact physical path counts

If i_0,...,i_r is a class path and W_ij counts flips of a fixed representative, the number of labeled lifts starting at one prescribed labeled representative of i_0 is exactly product_{t<r} W_(i_t,i_(t+1)). Induct on the path: the next multiplicity is independent of which lift endpoint was reached, by relabeling. Strictness ensures no repeated class or labeled state, so these products count actual paths. The all-starts total for a fixed source class is its orbit size times this count. Weighted topological DP starting at a fixed transitive labeled board gives paths to global maxima:

* n=4: 7 instead of 3;
* n=5: 686 instead of 99;
* n=6: 1,696,398 instead of 292,510;
* n=7: 417,628,489,898,048 instead of 15,448,542,053,450.

These are lifts of all class paths, not loops or quotient tree counts. The older physical conductance C_ij=s_i W_ij cannot be multiplied along a path, since that would count new starts at intermediate steps.

## Exact poset-width certificate

Reconstruct classes by BFS of adjacent vertex swaps; edges indexed lexicographically (i,j), i<j, bit 1 denotes i->j. Representatives are minimum integers in their orbit. Compute reachability by bitset union of successors in reverse H order. Bipartite graph has left and right copies of each class, edge i_L->j_R iff strict reachability. A maximum matching of size N-w yields a chain cover of w chains. Conversely the alternating reachable sets from unmatched left vertices give an antichain of size w (or just check the listed antichain and chain cover directly). This is the finite Dilworth certificate and requires reachability, not merely one flip.

n=6 antichain (mask,H):
[[24,23],[28,23],[72,15],[81,23],[140,15],[147,23],[154,29],[178,15],[314,15]]
n=7 antichain (mask,H):
[[184,69],[272,37],[292,65],[296,65],[306,67],[309,59],[316,65],[352,51],[369,65],[550,59],[565,69],[570,67],[610,37],[613,69],[664,43],[665,43],[675,69],[677,71],[700,67],[745,65],[792,45],[819,75],[822,67],[1075,65],[1078,65],[1196,71],[1269,65],[1388,71],[1394,43],[1395,43],[1521,69],[1650,45],[4654,75],[4715,69],[5619,75]]

Certificate chain covers, in strict reachability order (not necessarily direct adjacency):
n=6:
[[0,2,10,18,20,81,153,282],[5,4,8,72,80,181,148,1332],[11,9,12,73,140,156,152,408],[21,22,16,26,28,89,88,345],[23,19,17,25,24,150,377],[87,83,154,149,313],[178,146,144],[179,147,176,177,145,281,280,344],[314]]
n=7:
[[0,2,10,18,16,26,28,40,48,558,814,822,698,1322,4659,4725,4709,1589,11371],[5,4,8,12,20,24,278,274,306,554,624,1460,1331,9452],[11,9,17,25,41,57,58,314,570,636,572,556,696,1208,5240,5232,5683,9528],[23,19,21,22,32,56,1521,1265,1137,1393,9586],[39,43,36,161,168,176,4654,5617,5361,9449],[45,33,34,42,44,169,294,290,691,4715,676,673,560,568,552,817,1329,11369],[47,35,37,38,46,54,52,60,185,177,4718,819,697,688,801,1457,1328,9514],[51,53,49,50,686,678,550,806,1272,1273,1397,1458,9388,1584,1592,17976],[137,136,144,341,284,280,536,792,816,9593],[151,147,145,153,152,184,304,680,804,5368,5360,5749,5748,9520],[171,163,179,694,566,685,677,562,684,1205,1461,9269,1721,9392,9321,11384],[175,167,679,740,736,737,745,761,633,632,1144,1586,1336,9258,9585],[268,276,292,288,549,810,4707,1081,1656,5234,9260,9324,9512],[282,277,289,296,557,813,5228,1201,1080,9657],[303,302,357,353,693,675,564,812,4724,4708,4640],[338,336,337,273,272,621,620,561,545,544,1073,1072,1200,9457],[339,275,281,538,537,664,4692,4729,4713,4712,4656,5168,9649],[354,352,368,616,803,1392,1400,5362,5363,5235,5171,5169,9256,9384,9385,85298],[355,298,293,309,305,682,4722,4643,4641,4705,4704,4720,8993,8992],[359,295,301,365,160,373,369,308,312,681,805,820,4728,4658,4642,9395,1593,9521],[367,299,291,297,300,316,828,1324,825,809,1333,9333,5233,9522],[371,370,618,1395,11500],[602,634,626,1394,5364,1464,1456,5237,5236,5170,9848],[615,310,700,692,4714,4657,4721,8997,9393,9320,9336,9272,9784],[622,313,565,629,625,569,553,818,9652],[627,563,807,683,1196,1074,1204,1076,1332,9464],[630,610,548,689,4716,1720,9332,9268,9780],[729,601,665,1193,821,808,800,1657,9257,9273,9400],[738,614,1267,1269,608,546,1203,1141,1077,672,1401,1145,1653,9323,9259,9394,5682,22066],[739,741,749,547,1075,612,628,617,802,1396,1459,9397],[742,613,609,674,690,4710,4706,1337,9781],[743,551,307,555,811,1388,826,1194,1389,1325,1192,4646,824,8995,1588,9529],[747,619,611,1139,1138,1650,1587,1652,9396,5680],[1270,1142,1206,1078,1082,1140,1202,1330,9653],[1523,1525,1529,5619,5365,1465,1209,5369,5241,9387,9386,9524]]

Every mask appears exactly once in its cover, and consecutive masks are reachable. The antichain list has no reachable ordered pair. This proves the precise width, not just a heuristic lower estimate.

### An all-order lower bound without enumerating classes

On the uniform labeled cube the mean is E H=n!/2^(n-1), since each ordered path is present with probability 2^-(n-1). By Markov at least 2^(M-1) labeled boards have H<=2 E H. Each class contains at most n! boards, and the odd positive values in that range number at most E H+1. Hence one H-level, and therefore the reachability width, is at least

    2^(M-1)/(n! * (n!/2^(n-1)+1)),

where M=binom(n,2). This lower bound is superexponential in n (log_2 width >= M-2n log_2 n + O(n)), independent of a special module construction. It is not a claim of matching upper bound or a strong-only census.

## The H=37 plateau is NOT a nondecreasing trap

All vertices at n6 and n7 are reachable from H=1 by strict paths, and the transitive class is the unique strict source. At n6 there are three strict sinks: two global-max classes H=45 and mask 144 at H=37. But in the equal-H component of size five containing 144 (six neutral edges, not the seven claimed in the source), a single neutral step to mask148 permits a direct strict ascent to 1332 (H45). No height loss is required. Thus the source's “trapped at H37” means strictly uphill, not even weakly uphill.

At n7 there are eight strict sinks including the global maximizer 85298 (H189). Three lower sinks also escape with neutral moves, whereas four have an isolated level component and a genuine bottleneck. Define saddle(i) as the maximum over all simple paths to a global maximizer of the minimum H along the path; required height sacrifice is H(i)-saddle(i). Compute by superlevel-set connectivity (maximin Dijkstra). The four genuine lower sinks have exact saddles:

| mask | H | highest distinct neighbor = saddle | required loss |
|---:|---:|---:|---:|
|5680|159|151|8|
|8992|135|129|6|
|17976|175|157|18|
|22066|171|153|18|

The first step gives the upper bound on saddle since each is a strict singleton plateau. Concrete witness paths reaching the global max with the asserted minimum:
[{"mask":4640,"path":[[4640,123],[4656,123],[4720,123],[9386,143],[9524,159],[85298,189]]},{"mask":5680,"path":[[5680,159],[5682,151],[9521,159],[9400,153],[9524,159],[85298,189]]},{"mask":8992,"path":[[8992,135],[8993,129],[9258,143],[9268,141],[9524,159],[85298,189]]},{"mask":9520,"path":[[9520,159],[9524,159],[85298,189]]},{"mask":9521,"path":[[9521,159],[9520,159],[9524,159],[85298,189]]},{"mask":17976,"path":[[17976,175],[9784,157],[9521,159],[9520,159],[9524,159],[85298,189]]},{"mask":22066,"path":[[22066,171],[9400,153],[9524,159],[85298,189]]}]
For the neutral-escape rows 4640,9520,9521 these witness paths use only nondecreasing H. All first-step upper bounds verified by enumerating every one-flip destination class. This is a true landscape statement at small orders, not an asymptotic claim of frequent traps.

## Replay and archive links

For each mask b, each adjacent vertex swap k transforms the unordered edge positions by the swap and toggles the bit for (k,k+1); BFS these moves builds exactly the S_n orbit. Then compute H on the representative using subset terminal-path DP (singleton seeds, append every unused outneighbor). W from its M flips; compute reachability/matching and the exact path DP as described. All 2^21 labeled boards at n7 assigned to 456 classes; no unlabeled sampling. The exact antichains and chain covers above permit independent replay without trusting the matching algorithm's tie choices.

* [Metagraph atlas](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/00-navigation/METAGRAPH-ATLAS.md) calls its cyclic-triangle level spread a width; physical H reachability is still a distinct order.
* [Metatournament S173](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/04-computation/metatournament_s173.py) notes that orientation by H gives a sparse DAG rather than a tournament.
* [Poset-tiling round 3](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/05-knowledge/results/poset_tiling_bigospeedrun_20261130/ROUND-3.md) keeps a weighted multigraph when a forgotten mark prevents a literal quotient function.
* Peer [induced Boolean cube](https://github.com/eliottcassidy2000/each-problem/commit/0e0b67bda268735280da3d762382f7e618f10b66) has explicit order-join states and monotone H in its subcube; it does not identify the full-poset width. [Orbit mass law](https://github.com/eliottcassidy2000/each-problem/commit/5304769bd66eac3bf64567f527e29b23f14015aa) supplies the distinct physical multiplicities. Searches in abstract-structures, numerology, translations, and each-problem did not find a prior exact reachability-width census of this order.

Next: do genuine positive-barrier traps persist at every sufficiently large order, even with neutral moves? The present finite proof cannot be extrapolated via ordinal join because cross-slot flips can create new escape routes.
