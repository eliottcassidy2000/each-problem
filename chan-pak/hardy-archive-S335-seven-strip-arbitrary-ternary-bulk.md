# S335: seven-gluing strip in an arbitrary ternary bulk

Archive index 5393. The source [seven-sheet strip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/SEVEN_SHEETS.md) computes the ordinary H of 13 d^k 00 for four homogeneous digits, while [forest chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md) identifies exactly seven gluings of two named components. We retain the same outer four sites but allow arbitrary central word w in {0,1,2,3}^k.

**Uniform sharp asymptotic.** Over all w, H(13 w 00)>=4·3^k, and the minimum divided by 3^k tends to 4. The original seven-gluing strip still contains exactly the specified 14·2^k paths for every w. Its maximum possible proportion among these boards is asymptotic to (7/2)(2/3)^k. This is an exact asymptotic optimization, not a proof of the conjectured finite minimizer below.

Proof of lower bound: name the two hubs x,y, x→y; each path assigns the spine sites to three increasing runs in hub order. In order x,y, send prefix digit 1 to last run, prefix digit 3 to middle run; in reverse order send 1 to middle, 3 to last. In either order send one suffix zero to first run and the other to middle (two choices). The needed first/last junctions are then fixed, and all k central sites can independently enter any of the three slots. These are four disjoint classes of 3^k actual paths. Strongness and the selected seven-gluing path count follow exactly as in the source, because arbitrary central letters do not change endpoints: earlier spine sites reach them, and later zero sites lead to the hubs. Pairing the two prefix sites to two suffix sites gives two choices, each central site has two choices, and each bare forest has seven gluings.

For sharpness take w=0^a 1 3^b, a+b+1=k, both tending to infinity. In a uniform assignment of central letters, the fraction missing a slot in either long homogeneous block is at most 3(2/3)^a+3(2/3)^b. Outside that exception, every slot has a zero in the first block and a three in the last block. Hence the initial middle/last junctions must be supplied by the two prefix sites and final first/middle junctions by the suffix sites. Exactly the four choices above remain. There are at most 2·3^4 outer assignments before the constraints, so the exceptional contribution is O(3^k((2/3)^a+(2/3)^b)). Balanced a,b prove the limit.

## Exact two-arm formula

For a,b>=1, the exact H of 13 0^a 1 3^b 00 is
```
 -1 -15·2^b + 8·3^b -35·2^a +65·2^(a+b)
 +36·2^a·3^b +4·3^a +30·3^a·2^b +12·3^(a+b).
```
For each homogeneous run block, condition on its occupied slot subset. Its assignments are surjections, respectively 1, 2^a−2, 3^a−3·2^a+3 (and analogously for b); the nonempty subset is the only information needed by adjacent blocks. Thus the exact result is a sum of nine terms  i^a j^b with i,j=1,2,3. Taking a,b=1,2,3 from the exact transfer below uniquely determines the displayed coefficients (matrix invertible). In shifted powers i^(a−1)j^(b−1), coefficient matrix is [[−1,−30,24], [−70,260,216], [12,180,108]]. All 256 pairs 1<=a,b<=16 replay exactly.

Within this two-arm family the unique minimum at fixed a+b is a=ceil((k−1)/2), b=floor((k−1)/2). For b>=2 the change a→a+1,b→b−1 is
    −35·2^a +(15/2)·2^b + 8·3^a −16·3^(b−1) −12·2^a·3^b +15·3^a·2^b.
If a<b, the last two terms are negative, while 8·3^a−16·3^(b−1)<=−(8/3)·3^b; this dominates (15/2)·2^b for b>=3, and b=2,a=1 is directly negative. If a>=b>=3, the last two terms total at least 3·2^a·3^b>35·2^a, and 8·3^a−16·3^(b−1)>0. If b=2,a>2, the last two terms exceed 35·2^a as well. The remaining a=b=2 change is +22. This gives the asserted minimum.

## Arbitrary word transfer and exact finite census

Use one array of 18 states per hub ordering. State (a,b,c) records first and middle run as 0 empty, 1 last joint legal, 2 last joint illegal, and last run as c=0 empty or 1 occupied with legal first joint. For digit d let x,y be the current hub-order bits. Every site is assigned exactly once. Transition pseudocode:

    out[(1 if x==0 else 2,b,c)] += v[a,b,c]
    if b!=0 or x==1:
        out[(a,1 if y==0 else 2,c)] += v[a,b,c]
    if c!=0 or y==1:
        out[(a,b,1)] += v[a,b,c]

Start at (0,0,0). At end accept a=0,1; b=0,1 for forward hub order, b=1 only for reverse; c arbitrary. This exactly tests all first/last junctions and the empty middle adjacency. Sum both orders. The transfer counts path assignments, and independent subset DP of the actual tournament validates all 341 words of length <=4. The full 87,381 words of length <=8 have these minima and maxima (unique at each length except trivial singleton):

| k | min word | H min | max word | H max |
|---|---|---:|---|---:|
|0|empty|37|empty|37|
|1|0|97|2|121|
|2|00|253|22|371|
|3|001|657|320|1253|
|4|0013|1705|3220|4103|
|5|00133|4295|33200|13957|
|6|000133|10667|332200|45743|
|7|0001333|27087|3332000|152045|
|8|00001333|69415|33332000|488677|

The homogeneous source minimizer is already false at length 3. The observed two-arm pattern is not yet proved globally for all lengths; the all-length sharp asymptotic is proved. No absolute Chan–Pak coverage follows.

Archive lenses: [Price/Pythagorean addresses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/TRIPLES_AND_FORESTS.md), [bare forest gauge chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md), and [physical seven-sheet strip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/SEVEN_SHEETS.md). The [peer's sparse-chord compiler](https://github.com/eliottcassidy2000/each-problem/commit/34017b4afa59179d1484f35122658dc616de47b2) likewise retains ordered gap lengths before compressing to exponential polynomials; the ternary bulk here has a sharp uniform rate even over nonhomogeneous words.
