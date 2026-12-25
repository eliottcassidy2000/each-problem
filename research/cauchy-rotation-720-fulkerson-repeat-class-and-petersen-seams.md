# Six-matchings double covers: the exact repeated-matching law and Petersen seam census

Transfer 720, [S116n21](https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99). A cubic graph cannot have a proper two-edge-coloring at a degree-three vertex; a perfect matching is not a two-edge-coloring. The order-three and order-four flow distinction was corrected in transfer 718. Here we analyze the six-perfect-matching double-cover mechanism itself, with multiplicity conventions explicit. No assertion about existence for every bridgeless cubic graph is made.

## Exact universal repetition theorem

Let a six-cover be an **unordered multiset** of six perfect matchings of a finite cubic graph, every edge used exactly twice. No matching can occur more than twice. If a matching M occurs twice, all other four must avoid M. The complement G−M is a 2-factor; it must have all cycles even to admit any of the other matchings. Hence a repeated matching implies a proper 3-edge-coloring. Conversely a 3-edge-coloring gives a six-cover by doubling its three matchings. In fact every six-cover has exactly 3,5,or6 distinct matchings, never4.

Let E be the set of perfect matchings M whose complement is entirely even cycles, and c(M) the number of those cycles. Every matching of G−M chooses one of two alternations per component. Four matchings avoiding M and covering the complement exactly twice can be encoded by four binary strings of length c(M), balanced two and two at every position. There are 6^c ordered quadruples. If two rows coincide, the other two are both their bitwise complement, so the quadruple consists of two pairs; these account for exactly 3·2^c ordered quadruples (three partitions of the four row indices into pairs and 2^c choices for the pair containing the first index). Consequently with F_j denoting number of six-covers having j distinct members,
    F_3 = (1/3) Σ_(M∈E) 2^(c(M)−1),
    F_5 = Σ_(M∈E) (6^c(M)−3·2^c(M))/24.
For F3 each unordered 3-edge-coloring is seen from its three matchings and the residual alternating pair is unordered. For F5 the unique repeated M is already determined, and the remaining four distinct rows have 24 orderings. No other repeated type exists. In particular **every six-cover of a non-three-edge-colorable cubic graph must consist of six distinct matchings**. This does not give existence of F6.

## Exact Petersen base and six named pole combinations

Petersen has six perfect matchings. In its 15×6 incidence matrix B, each edge row has two ones, each column has five, and distinct columns intersect in one edge, so BᵀB=4I+J. The full column rank implies the unique multiset satisfying Bm=2·1 is m=1. This basic base case is verified by the matching enumeration below.

Use the Petersen labels and poles of [transfer 717](https://github.com/eliottcassidy2000/each-problem/commit/598f59055686c6dd1218e67a616df9a2890945ec). Let H delete vertices 0,1, with port groups (4,5),(2,6); G0 deletes edges 01,79, and G1 deletes 01,57. In each G group pair the endpoints of one removed edge. G0 has no cross adjacency between endpoints, G1 has one. For each of six unordered choices of two representative poles, use disjoint copies and join their four ports using all 24 bijections. The exact match and six-cover census below gives (number of perfect matchings ; F3,F5,F6), followed by number of bijections attaining it. Aligned means the two pair partitions match; crossed means not.

| poles | aligned | crossed |
|---|---|---|
| H,G0 | (20;0,0,24) ×8 | (20;4,0,26) ×16 |
| H,G1 | (19;0,0,22) ×8 | (21;4,2,22) ×8; (21;4,0,34) ×8 |
| H,H | (17;6,5,22) ×8 | (15;2,1,6) ×16 |
| G0,G0 | (28;8,4,64) ×8 | (28;4,0,64) ×16 |
| G0,G1 | (26;8,6,58) ×8 | (26;4,0,52) ×8; (26;4,2,52) ×8 |
| G1,G1 | (28;8,12,82) ×2; (28;8,8,74) ×4; (28;8,8,84) ×2 | (26;4,0,46) ×4; (26;4,2,46) ×8; (26;4,8,54) ×2; (26;4,4,56) ×2 |

In particular the two uncolorable aligned H–G representatives nevertheless have 24 and 22 double covers respectively, all distinct-matchings type. Crossing restores edge-coloring but need not preserve F5 or F6. Even the full number of perfect matchings plus the aligned/crossed bit cannot determine the six-cover count (H,G1 crossed and G1,G1 aligned already separate). These are explicit representative gluing checks, not a theorem classifying every snark dot product or every four-cut interface.

## Replay certificate

Enumerate perfect matchings by choosing the least remaining vertex, pairing with each adjacent unpaired vertex, and recurring on the remaining vertices. To enumerate six-covers, initialize residual demand 2 on every edge. At each step choose an edge with positive demand having the fewest candidate perfect matchings that use only still-positive-demand edges. Branch over those candidate matchings containing it, decreasing each of their edge demands by one. At exactly six selected matchings accept iff all demands are zero. Sort the six matching indices and dedupe multisets. Every valid cover survives by induction, since at least one of its remaining matchings covers the chosen edge. Independently compute the two displayed repeated-type formulas by following components of each complement 2-factor. The full enumeration on the 6×24=144 graphs agrees with the formulas for F3 and F5; direct edge-match incidence checks recover the unique base cover.

Archive links: [six-cut triple intersection boundary shadows](https://github.com/eliottcassidy2000/math/commit/33345b9ee09ca5dd99d5ec5e7502c6e2e8ca58e8) reconstruct already chosen partial covers by named matching masks; [Petersen independence-polynomial carrier](https://github.com/eliottcassidy2000/math/commit/555061aa5ed7941c68950ad9bfab58387bfb88cf) distinguishes six perfect matchings from independent-set counts; [alternating link thinning](https://github.com/eliottcassidy2000/math/commit/2721b335ddab0cce818798931273a5f2640eb50e) keeps alternating cycle obstructions before gluing. The peer's [matching-row symmetric-difference correlation](https://github.com/eliottcassidy2000/each-problem/commit/f2e4ab29b26eb84992627b397bfe2edef2b4f1ef) retains the active even-cycle components; here it is the complement 2-factor of a repeated matching that gives the exact count. No unrestricted Berge–Fulkerson, 5-flow, or Chan–Pak conjecture is proved.
