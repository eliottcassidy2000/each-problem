# Exact Hamilton heights through 74 from the Busch cutoff and SCC masks

This sharpens the [all-length cycle fence](https://github.com/eliottcassidy2000/each-problem/commit/22b2d7dc62e7c4273efa6fbefebcb5eec887ed7e). All odd positive heights at most 74 occur, except 7 and 21; all attained heights in this range other than 1 already occur in a strong tournament. The minimum required order for each such height is recorded below. This is a finite theorem, not Chan–Pak for all odd integers.

[Busch's 2006 exact minimum theorem, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) says that the minimum for a strong tournament of order n is 3·5^((n−3)/3), 5^((n−1)/3), or 9·5^((n−5)/3) in residues 0,1,2 mod 3, respectively. Thus orders 3 through 9 have minima 3,5,9,15,25,45,75 and the sequence is increasing. Every nontrivial SCC of a height-at-most-74 tournament has order ≤8, since Hamilton counts multiply across SCCs. For excluding 7 and 21 one needs only the strong orders through 6 (62 nontrivial classes in total), not order 7. The order bound is an application of Busch, not new.

## Complete canonical census and exact certificates

Edge slots are lexicographic pairs i<j on 0,…,n−1. Bit 0 directs i→j and bit 1 reverses it. Starting from the singleton, attach each new vertex in all 2^(n−1) ways to each representative. Place vertices into increasing outdegree blocks and minimize the mask over permutations within the blocks, retaining one of each mask. This is a complete isomorphism generator: deletion provides a prior representative, and any isomorphism preserves the scores. For reachability start from each vertex and repeatedly union its reachable out-neighbors; for Hamilton counts use the standard exact subset ending-vertex recurrence
```
F({i},i)=1; F(S,j)=sum_(i in S−{j}, i→j) F(S−{j},i).
```
Round totals (order, all classes, strong classes) are
```
2 1 0
3 2 1
4 4 1
5 12 6
6 56 35
7 456 353
8 6880 6008
```
Distinct strong heights up to 74, by order, are:
```
3: 3
4: 5
5: 9, 11, 13, 15
6: 15, 17, 19, 23, 25, 27, 29, 31, 33, 37, 41, 43, 45
7: 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 61, 65, 67, 69, 71, 73
8: 45, 49, 51, 53, 57, 59, 61, 63, 65, 69, 71, 73
```
One strong certificate (height: order, mask) at minimum order:
```
3: 3, 2
5: 4, 22
9: 5, 478
11: 5, 363
13: 5, 334
15: 5, 76
17: 6, 16254
19: 6, 11646
23: 6, 15319
25: 6, 10717
27: 6, 27902
29: 6, 26557
31: 6, 26526
33: 6, 26587
35: 7, 745406
37: 6, 2523
39: 7, 980478
41: 6, 2460
43: 6, 9116
45: 6, 10074
47: 7, 1040303
49: 7, 774077
51: 7, 1275639
53: 7, 686011
55: 7, 974717
57: 7, 157630
59: 7, 1701630
61: 7, 685886
63: 8, 213646846
65: 7, 157629
67: 7, 750846
69: 7, 1799166
71: 7, 1818365
73: 7, 1818302
```
Positive certificates can be replayed directly, without using canonical generation. Height 1 occurs on the singleton. A nonstrong tournament of order at most eight has at most two nontrivial SCCs, whose sizes can be (3,3),(3,4),(3,5),(4,4), or the reversed size order, with singleton padding. The possible products are therefore 9,15,27,33,39,45,25; every one already has a strong representative no larger than the corresponding sum of component sizes. This proves the claimed minimum orders. Multiplicative closure under the 74 cutoff produces no further heights. In particular 31,35,53 are already realized with seven or fewer sites, despite missing from the specialized historical chart below.

Three historical lenses: [the three-butterfly seven](https://github.com/eliottcassidy2000/math/commit/5e58849ecd43b2d0aa5ddb8baf2db9e61ae75df7) is the starting obstruction; [the 3-adic restricted chart](https://github.com/eliottcassidy2000/math/commit/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff) emphasizes why that chart's holes need not be global; [the (2,3,n) defect spine](https://github.com/eliottcassidy2000/math/commit/0ff8cc2e092fad8aa11009db0707fed7619e29cc) suggests isolating a literal boundary before numerical comparison. Above 74 the finite rank cutoff increases; this note does not extrapolate the absence list.
