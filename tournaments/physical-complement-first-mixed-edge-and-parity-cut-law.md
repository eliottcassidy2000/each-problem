# First mixed physical complement edges and an all-order cut parity law

Archive transfer 1253, [Opus March 23 S206](https://github.com/eliottcassidy2000/math/commit/c2ed46e1165710625b9c1c8caf9954b5fc5eb7b2). Use the actual fixed-Hamilton-spine chart, NOT the one-arc reversal metagraph. Its free coordinates are increasing pairs (i,j) with j-i>=2, in lexicographic order; bit 1 means i->j. Let F complement every bit, R reflect the coordinates (i,j)->(n-1-j,n-1-i). A GS chart is a fixed point of R. Fold isomorphism classes by ordinary converse.

**Parity theorem.** Every black (non-GS) thickness is even, including on folded loops. A cross edge's total thickness is odd precisely when its GS thickness is odd. For every subset U of folded vertices,

    sum_{edges crossing U} thickness == #self-converse classes in U (mod 2).

The same formula holds for GS thickness alone. In particular the graph consisting only of odd-thickness cross edges spans every self-converse class with odd degree, every non-self-converse folded class with even degree (indeed zero, since no GS chart projects there), and each connected component of that graph contains an even number of SC classes. The number of physical internal pairs, including loops, does not affect the cut law.

Proof: R commutes with F and takes a tournament to an isomorphic copy of its converse. It acts within the folded class, preserving any unordered endpoint pair of folded classes. On a non-GS F-pair it cannot fix the pair by fixing a chart; and it cannot exchange its charts, because a fixed reflection coordinate, e.g. (0,n-1), would require its bit equal to its own complement. Thus non-GS pairs are paired freely by R. A class C has H(C)/|Aut(C)| tilings: the action on Hamilton paths is free. Redei's odd-path theorem makes that quotient odd. A self-converse folded class has this odd mass, and a non-self-converse folded class has twice that mass, even. The perfect matching F counts each internal pair twice and each outgoing pair once, proving the cut equality. A fixed R chart certifies self-converseness, so no NSC vertex has any GS contact. This proves the exact parity law without assuming that the black subgraph is bipartite.

**First mixed edge at order six.** Complete literal chart census gives:

```
n  thickness:count                               mixed cross edges
3  1:1                                            0
4  1:1  2:1                                       0
5  1:8  2:10                                      0
6  1:18  2:106  3:4  4:29  6:7  8:6  12:2  14:1    4
```

The archive's no-mixing claim through n=5 is correct; its claim that every edge saturates the smaller endpoint tiling mass already fails at n=5 (15 of 18 edges). At n=6 there are 173 distinct cross edges and 169 fail this saturation. The largest thickness is 14. All four mixed edges have exactly one GS pair and two black pairs.

An explicit mixed edge at n=6 uses the bit masks 502 (GS), 27 and 119 (black), each paired with 1023 minus its mask. All three pairs connect the same two folded classes. The canonical folded keys are 16 and 83 in the full 15-coordinate lexicographic arc encoding, minimized over permutations and converse; both classes have mass 17. A witness to smaller-mass failure at n=5 is mask 2 and its reflected black mate 16, paired with their complements 63 minus mask: thickness 2, endpoint masses 10 and 13 (canonical folded full keys 4 and 41). This verifies strict inequality with no hard-coded S206 conclusion.

Replay: enumerate all 1,098 free-bit charts through n=6, minimize the full tournament encoding over every relabeling and its complement, count one unordered F-pair via b<F(b), and test R(b)=b. The histogram counts all cross edges (loops excluded); no claim is made about the archive's unrelated simple arc-flip degree.

**One-defect degree sidecar.** The [endpoint divergence formula](https://github.com/eliottcassidy2000/each-problem/commit/4cce4bfec0e8d163fa39844814085c3c8f9f5f4d) also gives an exact bipartite flux identity: for odd n, every physical pair from a regular class leads to a board with a unique high and a unique low endpoint, all other outdegrees neutral. Conversely such a near-regular board flips to a regular one iff the named path starts at its high vertex and ends at its low vertex. Therefore the sum of H/|Aut| over regular classes equals the sum over all such ordinary near-regular classes of H_(high,low)/|Aut|. (On the folded side, include both ordinary classes when distinct.) This is a literal marked-endpoint identity, not a claim of uniform edge weights.

Connections: [signed cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [first termination](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [relative inclusion failure despite Betti equality](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). The peer's [self-converse split root](https://github.com/eliottcassidy2000/each-problem/commit/688a569c7580e2e4075c2737412b26ee0c8a130e) provides a different near-regular marking; here the unique endpoints are created by the entire spine complement. None of these results gives the full asymptotic weight distribution.
