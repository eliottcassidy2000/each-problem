# The 14-site snark seam: exact single alternating-cycle repair through order eighteen

Transfer 849, index 585, raw ordinal 586. [S90ds](https://github.com/eliottcassidy2000/math/commit/561b2f76d516389fc3168016af6a435bf4a7e955) attempts to connect the first 42 naturals through tournaments, Platonic solids, curvature, Bott slots and snarks. Its strongest claim, "seven universally forbidden", confuses independent restrictions; a finite table cannot prove such a universal principle. In particular its snark dictionary assigns zero to every order not in the dictionary (including 34 and 38), which is not a valid census. Tournament counts are superexponential in n, with log T(n)~(log 2)n²/2, not subexponential. The useful structural part here is the 14-site snark seam and its local repair cost.

We use the strict standard definition: simple cubic, girth ≥5, cyclically 4-edge-connected, and not 3-edge-colorable. The known enumeration of [Brinkmann–Goedgebeur–Hägglund–Markström](https://arxiv.org/abs/1206.6690) gives the Petersen graph at 10 and the next strict snarks at 18. [Their cubic graph data and definition](https://caagt.ugent.be/cubic/) distinguish weak and strict filters. The new result below is an independent finite marked-factor census with *local alternating repair costs*, not a claim to rediscover their isomorphism counts.

## 1. Boundary matters: arbitrary bridgeless cubic noncolorables exist on 14 sites

Replace a vertex of a cubic graph by a triangle whose three sites carry its three former external edges. The expanded graph is simple and bridgeless whenever the original was. A proper 3-edge-coloring of the triangle expansion must have the three external connections colored distinctly: inside a triangle each color occurs exactly three times in vertex incidences minus twice its internal edge count, hence its cut multiplicity is odd. With three cut edges the multiplicities are (1,1,1). Contracting the triangle therefore recovers a coloring of the original graph. Conversely a coloring of the original extends uniquely on that triangle.

The Petersen graph is noncolorable: it consists of outer five-cycle and inner five-point star with five matching spokes. A Hamilton cycle would use 2 or 4 spokes, since the number crossing the shore cut is even and positive. With two, each shore must use a spanning path of its five-cycle, so the two spoke labels must have separation 1 and 2 modulo 5 simultaneously, impossible. With four, rotate to the omitted spoke 0; the outer internal paths are 1–0–4 and 2–3, while the inner paths are 2–0–3 and 1–4 (separate shores). The selected spokes therefore close two disjoint five-cycles rather than one Hamilton cycle. No even 2-factor is possible on ten sites of girth five (the only alternative is two 5-cycles). A 3-edge-coloring would give an even 2-factor by taking two colors. This proves noncolorability without invoking a graph census.

Expanding two vertices of Petersen by triangles yields a 14-vertex simple connected bridgeless non-3-edge-colorable graph; repeating gives one on every even order ≥10. These are not *strict* snarks because triangles and cyclic three-edge seams were introduced. Thus the absence at 14 in the strict definition is not an arithmetic prohibition of seven, or a theorem about all bridgeless cubic graphs. This gives a precise contrast with the separate tournament H=7 obstruction.

## 2. Marked even-factor repair

In every bridgeless cubic graph Petersen's matching theorem supplies a perfect matching M; its complement is a spanning 2-factor. Proper 3-edge-colorability is equivalent to the existence of a perfect matching whose complementary cycles all have even length. If a marked M has an odd complementary component, call an alternating repair a switch along one cycle of even alternating edges between M and its complement. Its cost is the number of M-edges removed, half the alternating cycle length.

**Finite exact theorem.** Every simple bridgeless girth≥5 cubic graph of order 12,14 or16 is 3-edge-colorable; moreover for *every* marked imperfect-parity 2-factor at order 14 or16, a single alternating cycle of length ≤8 repairs it. At order 14 the shortest repair is exactly length 6 in the 5+9 shape and exactly length 8 in the 7+7 shape. At order18, in the entire marked bank, every colorable graph with an odd complementary 2-factor has a single alternating repair of length ≤12. Some colorable 9+9 cards require length exactly12. The noncolorable order18 cards are counted as marked presentations below, not counted as distinct strict snark classes.

This distinguishes parity of the cycle lengths, not just total order or even edge count. A matching in a cubic graph is a named port selection; replacing it by another matching changes the cyclic partition of its complement. In a proper 3-edge-coloring the two remaining colors alternate on those complement cycles.

## 3. Complete finite generation and independent order-14 certificate

The complement of any chosen perfect matching is a union of cycles. If any odd cycle occurs, an even number of odd cycles must occur; with girth≥5 and n≤18 exactly two odd cycles are possible. List all partitions into parts ≥5 with two odd parts (even parts ≥6). On contiguous labeled cycles of those lengths generate every perfect matching disjoint from the cycle edges. When adding an edge between two currently unmatched vertices u,v, require current graph distance ≥4 (including infinite distance). This is necessary for final girth≥5 and sufficient by induction: any newly created short cycle would have to use the new edge. Every final graph with the chosen factor can be so constructed, because its partial graphs cannot already contain a short cycle. Any choice of starting vertices and orientations of the factor cycles merely relabels this bank.

At 12 the only bad-parity shape 5+7 is impossible: neither pentagon nor heptagon admits an internal chord without a cycle of length ≤4, so every matching edge goes between shores of unequal size. At 14, the two shapes have 900 and 322 valid matching presentations. Quotient by the actual dihedral actions of the factor cycles, and by interchanging equal-size cycles. This gives respectively seven and three marked-factor orbits. The raw orbit sizes are 90×4+180×3 and 28+98+196. The following lists one representative matching and one explicit repairing alternating cycle per orbit. The first edge of the alternating cycle belongs to the matching, then edges alternate; close it from last to first. Cycles of the original factor are numbered consecutively from zero.
```
shape   matching                                     repair
5+9 0-5 1-7 2-9 3-12 4-10 6-11 8-13   0-5-13-8-7-1
5+9 0-5 1-7 2-9 3-13 4-10 6-11 8-12   0-5-6-11-10-4
5+9 0-5 1-7 2-10 3-12 4-8 6-11 9-13   2-10-9-13-12-3
5+9 0-5 1-7 2-10 3-13 4-9 6-11 8-12   3-13-12-8-9-4
5+9 0-5 1-7 2-11 3-13 4-9 6-10 8-12   0-5-6-10-9-4
5+9 0-5 1-8 2-11 3-6 4-10 7-12 9-13   0-5-13-9-10-4
5+9 0-5 1-8 2-12 3-6 4-10 7-11 9-13   0-5-13-9-10-4
7+7 0-7 1-9 2-11 3-8 4-13 5-10 6-12   0-7-13-4-3-8-9-1
7+7 0-7 1-9 2-11 3-13 4-8 5-10 6-12   0-7-13-3-4-8-9-1
7+7 0-7 1-9 2-12 3-8 4-10 5-13 6-11   0-7-13-5-4-10-9-1
```
Thus only ten local checks are needed once the exact dihedral orbit bank is generated. The automorphism action here preserves the *marked factor*, and is not the unmarked graph isomorphism relation. For n16 the three shapes 5+5+6,5+11,7+9 have 20,66,30 marked-factor orbits respectively, obtained by the same rotation/reflection generators.

## 4. Exact full replay, including first order with a six-edge switch

For each completed marked graph recursively enumerate all its perfect matchings M'. Test the cycles of G−M' for even lengths. For an admissible M', the symmetric difference with M consists of disjoint alternating even cycles. Keep both the minimum number of components in the difference and the minimum number of removed M-edges. If the cost is ≤5, there must be just one component at this cost, since every alternating cycle in a simple girth≥5 graph has length at least6 (three matching edges each). For the four normalized 9+9 candidates of cost6, a separate direct single-component minimization verified cost6 itself is achievable by one cycle.

Counts of marked presentations:
```
n shape     all       noncolorable    min cost3   cost4   cost5   cost6
10 5+5      10           10             0           0       0      0
12 5+7       0            0             0           0       0      0
14 5+9     900            0           900           0       0      0
14 7+7     322            0             0         322       0      0
16 5+5+6 31200            0         28200        3000       0      0
16 5+11  12540            0         10670        1870       0      0
16 7+9    6552            0          5040        1512       0      0
18    5+5+8    343200    3200    279200    55200    5600    0
18    5+6+7    297360    0    267960    26880    2520    0
18    5+13    244920    1300    186810    53430    3380    0
18    7+11    164164    0    134596    25410    4158    0
18    9+9    163116    1026    114696    46386    972    36
```
All graphs in these completed banks are connected (in the last two shapes, two odd cycles require a crossing matching edge). The n18 total is 1,212,760 marked presentations, of which 5,526 have no even 2-factor. The remaining 1,207,234 all admit one alternating cycle repair, 983,262 of minimum cost3, 207,306 of cost4, 16,630 of cost5 and 36 of cost6. These are counts with a fixed positional marked 2-factor and arbitrary added matching; one graph may have many such presentations. No claim that all 5,526 satisfy cyclic edge-connectivity 4. In the 9+9 fixed-spoke bank the 4 cost6 witnesses share all-crossing matching structure; e.g. matching partner list
    [9,11,13,15,17,10,12,14,16,0,5,1,6,2,7,3,8,4].
Here 0..8 and 9..17 are the two cycles.

For the last two 18-site shapes the replay fixes one crossing edge: 0→7 in 7+11 (all seven short-cycle vertices must match across), and 0→9 in 9+9 (at least one crossing is forced by odd cycle sizes, so rotations suffice to normalize one). The first bank has 14,924 cards and multiplying all counts by 11 restores the labeled bank. The second has 14,024 cards (110 uncolorable, 9,288 cost3, 4,554 cost4, 68 cost5, 4 cost6). Restore the entire positional count by adding weight 81/k to each card with k crossing matching edges: every one of the 81 potential crossing edges appears symmetrically, and each unnormalized card is counted k times. k is odd, and all denominators divide315. The weighted integer totals were independently checked. All other rows used the literal full positional bank.

Minimal generation/replay pseudocode:
```
generate(rem,adj,matching):
    if rem empty:
        enumerate all perfect matchings by choosing least available vertex
        for every matching P:
            compute cycle lengths in adj minus P
            if every length even:
                compute components of M symmetric_difference P
                update min removed edges and min components
        return
    u=least vertex in rem
    for v in rem with distance_adj(u,v)>=4:
        add edge uv; recurse removing u,v; remove uv
```
For n≤16 the complete enumeration used 46,610,8134,1716,209716,115286,47980 recursive nodes for the seven listed shapes respectively; all complete matchings were checked. The two tests (colorability from an even factor and physical cost from symmetric difference) use named edges, not a spectral or score proxy. The 14-site finite witness table is an additional replay independent of counting all alternate matchings on every positional presentation.

Three archive lenses:
- [Noncrossing half-Kempe atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4113-maximal-noncrossing-half-kempe-atlas.md) keeps actual alternating path contacts; here the alternating cycle is the minimal repair carrier.
- [Petersen product/polytope](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/petersen_product_4polytope_attempt_20261001.md) separates matching noncolorability from apparent product geometry.
- [Boundary support and Blanuša multipoles](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/boundary_support_20261020_snarks.py) retains named semiedges, explaining why triangle padding is not allowed in a strict snark.
- The peer's [exact elementary bounded H component census](https://app.slack.com/archives/C0CR5PHT4LR/p1798316365790539) likewise obtains a finite physical bank before interpreting the exceptional values. The 7 in the tournament statement and the 7+7 factor split here arise from different restrictions.

Next: characterize the six-edge (12-cycle) repair obstruction from the 9+9 pattern alone, or extend the marked alternating-repair property beyond order18 with sharp failure examples. No unrestricted Pollock, Moore, or snark coloring theorem is implied.
