# Transfer 642 — complete eight-site rank-one distinct-path homology census

Historical source [Opus S72d](https://github.com/eliottcassidy2000/math/commit/61f68d4f81028974f3cbad88293ecb1f9195aab0) reports one sampled eight-site simultaneous β1=β4=1. The representation matters: these are globally distinct-vertex paths, not the ordinary regular GLMY paths analyzed in transfer 641. This pass completely classifies the eight-site rank-one subclass over Q, F2 and F3, with exact rational certificates rather than interpreting agreement of modular ranks as a proof.

## Complete result

Using the intrinsic unique-carousel classification, each H1-nonzero board of order 8 is an inflation of an odd carousel of order 3,5 or7 by nonempty arbitrary children, unique up to rotations. Enumerate all child isomorphism classes recursively up to order6 (counts 1,1,2,4,12,56); enumerate all ordered compositions of 8 into q parts, with one child type per part, keeping exactly the least rotation of each decorated word. The census has 104 outer triangle, 14 outer pentagon and 1 outer seven-carousel types, a total of 119, agreeing with the [archived inventory](https://github.com/eliottcassidy2000/math/commit/9594c2d3a9d041771471ce6100196787567cc366).

In the distinct-vertex path convention all 119 have β0=β1=1. Their entire remaining Betti inventory over Q, F2 and F3 is:

| additional nonzero ranks | number of isomorphism classes |
|---|---:|
| none | 116 |
| β4=1 | 2 |
| β5=1 | 1 |

The two β4 examples are the converse pair C3[1,C3,S4] and C3[1,S4,C3], where S4 is the unique strong four-vertex tournament. The β5 example is C3[TT2,C3,C3]. They are distinct types by the unique module inventory and rotation-only outer automorphisms. No β2 or β3 accompanies H1 at this order. In particular the historical sample's β1/β4 exception has exactly two possible isomorphism types, and it misses a third β1/β5 exception. The labeled counts are 2·8!/3=26880 for the first pair and 8!/9=4480 for the latter. The strong four-child has trivial automorphism group (its two score classes have sizes two and automorphism groups of tournaments have odd order); the outer rotation cannot fix nonconstant size words. This counts 31,360 actual labeled boards, not a sample frequency.

## Exact raw rank data

Use the outer order A→B→C→A, inner C3 arbitrary directed orientation, and S4 arcs specified by rows (0001,1000,1100,0110). For the converse pair listed above, both have:

    allowed A: 8,28,86,220,464,684,624,273
    raw full B: 0,7,47,177,443,678,624,273
    forbidden F: 0,0,27,138,400,658,618,273
    Omega D: 8,28,59,82,64,26,6,0
    boundary R: 0,7,20,39,43,20,6,0
    Euler χ=1.

For C3[TT2,C3,C3]:

    allowed A: 8,28,96,270,600,1008,1152,621
    raw full B: 0,7,47,173,487,953,1143,621
    forbidden F: 0,0,27,124,390,840,1089,612
    Omega D: 8,28,69,146,210,168,63,9
    boundary R: 0,7,20,49,97,113,54,9
    Euler χ=−1.

Each row includes degree zero and terminates at seven. The full and forbidden ranks listed agree over both F2,F3. Every one of the 833 forbidden matrices for the 119 boards has complete integer elimination with only ±1 pivots and absolute intermediate coefficients at most 1; hence the Omega ranks are exact and base change to each field is valid. In every degree rational homology rank is bounded above by its F2 rank. On 116 ordinary types this, together with the known integral H1=Z, forces the stated rational vector. On the three exceptional types the exact integer Euler χ forces the unique remaining possible positive rank to equal one. Thus the rational conclusion does not rest on assuming modular rank equality. Universal coefficients then exclude 2- and 3-primary homology torsion on all 119 boards, not arbitrary larger primes. Full raw matrices need not have unit pivots in the particular greedy ordering; 295 of 833 did, so no claim of complete Smith form is made.

## Reproducible enumeration and rank algorithm

Use recursively enlarged child representatives with canonical edge mask (minimum over every vertex permutation); distinct masks are the child types. For each decorated carousel composition, compare the sequence of (size,child index) under every cyclic shift and keep only the least. Generate T by cross-arc i→j iff 1≤(j−i mod q)≤(q−1)/2. In degree p, extend every allowed distinct path by every outgoing vertex not yet present. Index its raw boundary rows with all allowed shorter paths first, then any newly encountered forbidden face. For each column emit the signed list of deleted positions. The following pseudocode is the exact rank algorithm used:

    for each degree p=1,...,7:
      M = columns of all signed deleted faces of all allowed p-paths
      F = restriction of M to rows after the allowed shorter paths
      a = rank_F2(F); b = rank_F2(M)
      assert rank_F3(F)==a and rank_F3(M)==b
      U = integer_unit_elimination(F)
      assert U.complete and U.rank==a and U.maxabs<=1
      D[p] = count(allowed p-paths) - a
      R[p] = b-a
    beta[p] = D[p] - R[p] - R[p+1]

For modular elimination pivot on the smallest nonzero row, normalize, and clear it using the stored pivot column. For the integer check use the same procedure, rejecting any prospective pivot other than ±1; store columns as sparse integer (row,value) maps and keep *all* forbidden rows. For an explicit replay of F2, F3 and unit pivot routines see [transfer 416's code](https://github.com/eliottcassidy2000/each-problem/commit/8b22a12cea98fee481eacf8571949bd2213bfcb1), which applies verbatim with n=8 and these child banks. For extra control 833 raw and forbidden pairs were reduced in each of two fields and the Euler characteristic computed from D, not from the modular homology output.

## Archive lenses / related work

* [First convention-drift audit](https://github.com/eliottcassidy2000/math/commit/ea35ba803c9550691a317178061cbc0a9244c115): distinct and regular chains separate at degree 3; here the exceptional high-degree groups disappear in the ordinary regular convention by the global rotation prism.
* [Chordless six-cycle distinct fillers](https://github.com/eliottcassidy2000/math/commit/2fe91c93c66d720bf49bd865d5118ae334936e76): local degree-three certificates do not settle higher repeated-image obstructions. The present eight-site subclass has no H3 but has actual H4/H5.
* [Count-preserving divisor gluing](https://github.com/eliottcassidy2000/math/commit/9c98029195354d80cedf372b83dee340bf7fd29c): exact relative Euler tests distinguish the topological objects and quantify what the degree information misses.
* The peer [winding-pruned interval H3 theorem](https://github.com/eliottcassidy2000/each-problem/commit/1264a734834aa79033c4d4912e78cf294f29e454) gives integral distinct H3 vanishing on ordinary interval cards, not arbitrary inflated fibers. This census adds all eight-site rank-one substitution types; the arbitrary-order distinct H1/H3 implication still needs a proof. [Transfer 416](https://github.com/eliottcassidy2000/each-problem/commit/8b22a12cea98fee481eacf8571949bd2213bfcb1) already established higher cooccurrence on nine sites, so this is a complete lower-order classification, not the first higher cooccurrence in general.
