# Uniform two-gate repair on larger anti-aligned circular shores; exact deletion image law through n=11

User's [seven-shore deletion census](https://github.com/eliottcassidy2000/each-problem/commit/89113f974e19a7912817d98562936ffdfb1d7099) leaves the mixed cards without a matched triangle. The following local rule repairs ANY pair of directed triangles meeting a simple common-neighbor guard, and is enough for all mixed critical deletions in every larger circular shore. We separately certify primitive normalization through n=11, not a claimed all-order upper bound.

## Two-gate lemma for opposite tournaments with matching returns
Index the B shore by its matched A labels, so its internal tournament is A^op. Between shores all arcs A→B except b_j→a_j. Let I,J be the live index sets, K=I∩J. Choose directed triangles S on A, T on B. Their formal product of edge cycles is a raw regular 3-cycle. Its bad terms are exactly a j b_j b_d at common triangle labels j, where a→j is the preceding A triangle edge and b_j→b_d the following B edge, so d→j on A.

Suppose j has an outneighbor z∈K. Since d→j→z, d≠z; also a≠z. Form the allowed 4-path w=(a,j,z,b_j,b_d). Its raw boundary is
```
∂w=(j,z,b_j,b_d)−(a,z,b_j,b_d)+(a,j,b_j,b_d)
      −(a,j,z,b_d)+(a,j,z,b_j).
```
All faces except the target seam and possibly (a,z,b_j,b_d) are allowed. Subtract the boundary with the sign of the bad term. If a→z, the repair is finished. Otherwise z→a and the remaining forbidden word (a,z,b_j,b_d) is removed by the allowed 4-path w'=(a,b_z,z,b_j,b_d). Its boundary is
```
∂w'=(b_z,z,b_j,b_d)−(a,z,b_j,b_d)+(a,b_z,b_j,b_d)
       −(a,b_z,z,b_d)+(a,b_z,z,b_j).
```
Only the second term is forbidden, because b_z→b_j corresponds to j→z, and z≠d, a≠z. Choose the sign to remove it. No new bad seam occurs. Each initial bad term takes at most TWO gates; they can be processed independently. In the enlarged digraph D (add forward arcs on the matched pairs), these gates and ALL their faces except the same-shore bad face might or might not be allowed, but the difference between finished cycle and original product lies in the **raw** boundary image of allowed 4-paths of D. This is all that is needed for the normalization functional below, which vanishes on raw boundaries, whether or not a particular gate alone is in Ω4(D).

## All-order mixed-card availability
Let n=2m+1, m≥3, each shore circular with permitted steps1..m. A transitive subset has at most m+1 vertices, since its source beats all the others. After mixed deletions of at most m vertices total, both shores have size≥m+2 and contain directed triangles. The common set K has at most one sink. If K has a sink, choose a triangle avoiding that sink on the larger shore: its surviving size less the one excluded vertex is at least 2m−floor(m/2)>m+1. On the other shore choose any triangle. Then no common selected label is the sink, hence each bad seam has a common outneighbor. The gate lemma gives an actual integral cycle on every mixed card without solving a boundary matrix. For one-shore deletions of at most m, if the depleted shore contains a directed triangle, choose it and choose any triangle on the intact shore. Its common triangle labels each have a successor in K, so the same rule works. Removing exactly m labels on a shore leaves a transitive subset iff the survivors are m+1 consecutive circular labels (the source must use all m outneighbors), yielding exactly 2n candidate failure cards. This last statement alone does not prove the failure of homology on those cards.

This also handles all deletions of fewer than m: a one-shore survivor has >m+1 vertices. At most six gates are required, independent of n. Cauchy's and Noether's five-label embedding arguments give a complementary small-core repair, especially at the critical budget where K is transitive.

## Primitive normalization in the enlarged parent
For n=5,7,9,11 compute the full raw signed d4 on D, where every matched pair has both arcs. Eliminate highest regular face indices first (word encoding successive base32 digits with initial sentinel1); only unit pivots. For each product of two directed triangles, reduce it against this full raw boundary bank. In every case the first remaining coordinate is exactly word (1,0,1,2n−1) with value −1. Extract its negative as an integer functional on the raw quotient: triangular unit-pivot elimination gives a well-defined linear coordinate (remove pivot rows even after recording a nonpivot). This vanishes on ALL raw allowed 4-path boundaries, regardless of forbidden-face invariance. Thus the local gates preserve its score +1. In particular, every constructed repaired cycle detects a primitive class in the actual parent U and its deletion image. The known integral parent H3=Z at n7,9 and the newly verified n11 rank-one unit certificate show that the detected image is the whole integral parent group.

Exact enlarged-parent receipts:
```json
[{"n":5,"N":10,"cnt":3770,"rank":3220,"ops":12542,"max":2,"triProducts":25,"firstResiduals":["1081385,-1"]},{"n":7,"N":14,"cnt":17864,"rank":13629,"ops":93233,"max":2,"triProducts":196,"firstResiduals":["1081389,-1"]},{"n":9,"N":18,"cnt":57618,"rank":39312,"ops":398315,"max":2,"triProducts":900,"firstResiduals":["1081393,-1"]},{"n":11,"N":22,"cnt":147752,"rank":90805,"ops":1238271,"max":2,"triProducts":3025,"firstResiduals":["1081397,-1"]}]
```
n11 actual parent: {"n":11,"A3":16335,"A4":133650,"a":{"rank":6984,"fr":5445,"ops":83951},"b":{"rank":83215,"fr":73865,"ops":734892},"H":1}.
Failing adjacent whole-shore cards, exact signed unit pivots:
```json
[{"n":9,"A3":2501,"A4":13040,"a":{"rank":1417,"fr":1092,"ops":6262},"b":{"rank":9716,"fr":8632,"ops":27755},"H":0},{"n":11,"A3":5480,"A4":34326,"a":{"rank":2679,"fr":2040,"ops":16006},"b":{"rank":22896,"fr":20095,"ops":94469},"H":0},{"n":13,"A3":10543,"A4":76992,"a":{"rank":4528,"fr":3420,"ops":34084},"b":{"rank":46356,"fr":40341,"ops":251344},"H":0}]
```
The n13 failing card also vanishes, but n13 parent normalization not asserted here. Rotations and converse give all 2n failure cards from one representative at each order.
Direct cycle replay on every size-m deletion with two surviving triangles:
```json
[{"n":7,"count":350,"mixed":294,"fail":14,"gates":755,"max":6},{"n":9,"count":3042,"mixed":2808,"fail":18,"gates":4487,"max":6},{"n":11,"count":26312,"mixed":25410,"fail":22,"gates":31348,"max":6}]
```
Thus the deletion-image law is exact at n=7,9,11: respectively 14,18,22 fail, and 350,3042,26312 retain the primitive generator. All smaller deletion sets retain it by the same guarded repair and normalization. This is stronger than a card Betti census: each surviving card has an explicit cycle of integral score +1. The exact rank-one claim is only for the parent, not every surviving card.

## Scope and reproducibility
The uniform construction is independent of any rank calculation. To replay it, choose a directed triangle by scanning ordered triples on each shore, avoid the sole common sink on the larger shore, generate the nine formal edge-product paths and apply the one/two boundary rules above to each bad seam. Check final raw boundary zero and all paths allowed. The raw dual calculation can be reproduced with the unit-pivot method in [the previous ten-vertex certificate](https://github.com/eliottcassidy2000/each-problem/commit/640102582ea767a2fbbcd91df4298d782949fbcf), changing the graph and using *full raw* d4 for D before reducing triangle products. The all-order normalization and all-order vanishing on transitive depleted shores remain open here. An arithmetic pattern of first residuals is not a proof beyond the verified sizes.

Archive roots: S48 inclusion, S51c normalized flip cocycle, S306 named matching receiver. The two-gate rule extends [Lagrange's five-shore triangle repair](https://github.com/eliottcassidy2000/math/commit/662d7d8cec5e10011589722e242b5d01fe3e8ec4); no reliance on a per-card search for cycles.
