# Dyadic address bands versus their literal center overlap

In the [C5 two-contact formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798299698276509), use U bands [2^b,2^(b+1)) and replay through X=10^7. The base target universe has 1,666,666 integers 5 mod 6. For each exact lower center, store a bit mask of the bands hitting it. The full image has size 585997; 186593 centers are hit by multiple bands, and maximum band multiplicity is 11. This distinguishes multiple physical pairs in one band from cross-scale overlap.

For b=0,...,15 the triples (address count, distinct centers, centers new to all previous bands) are:
0: 59033, 58019, 58019
1: 58970, 57900, 55779
2: 58526, 57524, 53353
3: 58173, 57161, 50991
4: 57965, 56765, 45464
5: 57841, 56657, 43323
6: 57754, 55845, 40201
7: 57653, 56302, 35949
8: 57499, 55559, 33166
9: 57207, 56092, 30084
10: 56657, 55605, 29232
11: 55538, 54520, 27919
12: 53279, 52337, 26445
13: 48755, 47899, 24169
14: 40824, 40077, 21547
15: 19778, 19463, 10356

Adjacent-band intersection sizes for pairs (b,b+1), b=0,...,14:
0, 2170, 2241, 2203, 2692, 2901, 4840, 2851, 4619, 2149, 2388, 1817, 1705, 1367, 652.
For a uniform independent reference, b=5,6 predict (56657*55845)/1666666≈1898 overlaps but actual is 2901; b=12,13 predict roughly 1504, actual 1705. The larger 4840 value is for bands 6 and 7, and 1367 is for bands 13 and 14. The mean address law does not imply decorrelation of the sets.

Replay: precompute C with C(1)=0, C(2P)=C(P)+P, C(2P+1)=C(P)+1[P even]. Enumerate positive U,V with 120UV<=X; evaluate 120UV+63U+42V+15(C(U)+C(V))+62+9(1−V mod2)−6(U mod2) and ignore values >X. OR bit floor(log2 U) into the mask of the center. Then tally band mask multiplicities, intersections, and first hits. These are exact finite counts, not an image-density theorem.
## Same-product versus changed-product collisions

Following the [named dyadic swap](https://app.slack.com/archives/C0CR5PHT4LR/p1798300603849219), each center retains the multiset of (band, UV). For each bucket count unordered pairs of distinct physical addresses. In the order (different product, same product): all pairs (374254,582); cross-band (356421,449); bands 5–6 (3071,23); bands 12–13 (1782,0); bands 1–12 (4992,5). Of the 186593 centers hit across multiple bands, 425 have at least one same-product cross-band pair and 186468 at least one different-product pair; 300 have both. Thus only 125 are explained exclusively by product-preserving cross-band collisions. Do not compare these pair counts directly to intersection sizes, which count target integers only once. This isolates a finite image phenomenon that the exact same-product family cannot explain by itself.
