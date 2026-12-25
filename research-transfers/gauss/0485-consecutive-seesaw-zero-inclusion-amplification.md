# Transfer 485 — consecutive seesaw failure and zero inclusion amplify in the distinct-path convention

Source [Opus S55](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) finds order-eight consecutive nonzero Betti numbers and a zero inclusion between positive H3 groups. We convert these into exact unbounded families, explicitly in the distinct-vertex path convention.

## Integral mixed founder
Use mask 10494530 on eight sites, lexicographic upper edge bits, 1=low→high. Its adjacency rows are
00100001
10001000
01010000
11000001
10110010
11111000
11110100
01101110.
The raw (A_p,rank D_p,rank F_p) triples for p=1,…,8 are
(28,7,0),(84,46,25),(210,169,131),(424,401,361),(640,633,611),(642,642,635),(319,319,319),(0,0,0).
All nonzero raw boundary Smith factors are units: select a unit pivot minimizing row/column support product and clear its row, as in [Transfer 484](https://github.com/eliottcassidy2000/each-problem/commit/4ad740cb0f451ee95fd328913a98a6d5c11eb5fe). Maximum intermediate absolute value 1 for p=3,…,7 in this replay; forbidden-row pivots are units too. Consequently the only nonzero reduced integral homology groups are H3=H4=Z. The same ranks hold in every field, and B_p saturation in the full raw lattice implies saturation in the allowed cycle coordinates. Regular paths give β3=1 but β4=0 by independent ranks, so this founder is convention-sensitive.

For the ordinal join of k copies of this founder, unique splitting of paths into ordered factor runs identifies the augmented distinct-path chain complex with suspended tensor product (same proof as regular in transfer 482, no vertex can repeat across disjoint factors). All homology groups are free, and the Künneth product gives the reduced rank polynomial
t^(4k−1)(1+t)^k.
Thus for k arbitrarily large there are k+1 consecutive nonzero degrees, with middle binomial ranks exponentially large. At k=3, odd degree 13 already has rank 3. This refutes consecutive and adjacent-odd seesaws and universal high odd-degree Boolean ranks in the distinct-path setting, but does not settle regular GLMY higher-degree bounds or general H3≤1.

## Amplifying a zero inclusion even when complete Betti decks agree
Use the eight-site [zero-inclusion witness](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) W with outneighbor bit masks [62,164,88,98,202,212,131,13], deleting vertex 0. New complete integral rank replay gives BOTH W and its deletion B only H3=Z in reduced degrees. For W the raw (A,D,F) triples p=1,…,8 are (28,7,0),(94,49,28),(260,188,143),(582,512,441),(974,931,861),(1088,1076,1033),(601,601,589),(0,0,0); for B they are (21,6,0),(59,35,20),(131,103,79),(219,201,174),(243,240,222),(133,133,130),(0,0,0). Complete unit-pivot elimination as above gives all homology free. Their common positive H3 nevertheless has zero inclusion B→W, by that independent four-rank certificate.

Join W ordinally with k copies of distinct Paley7 (its only reduced H4=Z^6). Delete the same vertex of W. Now both parent and child have **identical entire reduced homology**, concentrated in degree 5k+3 with rank 6^k. Their inclusion is zero by naturality of the tensor factorization, as the W coordinate map is zero. Relative H in degrees 5k+3 and 5k+4 each has rank 6^k, and all other relative groups vanish. In particular arbitrary large positive groups with an identically zero deletion map, identical Betti decks, and arbitrarily high odd degree (even k) are realized. Alternatively joining W with k mixed founders above yields identical binomial Betti decks across k+1 consecutive degrees and zero map in each. No homology-rank-only injectivity criterion survives.

Three archive lenses: [frame-stratified dipole/coherence](https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57) separates identical scalar reads from the actual direction; [Paley boundary-square equation](https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465) keeps the literal boundary relation; [Joukowski interlacing bridge](https://github.com/eliottcassidy2000/math/commit/0321bbe572935c4803fb1f70ddeea145a60e14fd) contrasts a root-pattern constraint from an actual tensor grade. Hardy's [exponential Paley relative family](https://github.com/eliottcassidy2000/each-problem/commit/94e44af5697e5be6108c48d5b9b1e7484f6420d2) grows rank by the same factor 6; the new wrinkle here is equality of the entire absolute decks while the inclusion is identically zero.
