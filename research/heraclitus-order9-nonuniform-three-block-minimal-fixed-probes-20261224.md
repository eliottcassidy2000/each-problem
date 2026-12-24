# Order-nine nonuniform triple blocks: complete optimal fixed-probe classification

Continues [Parmenides's 4096 board census](https://github.com/eliottcassidy2000/each-problem/commit/77c1499b875b0a6d5f5f9eae9b7eb6b0c1e58d76). Concurrent credit: Parmenides [two adaptive reads](https://github.com/eliottcassidy2000/each-problem/commit/e94b230027de12046b2b3523d445ea2bcd5e4c55) also independently established the fixed minimum of three, and obtained a strictly better adaptive bound. Here characterize ALL minimum fixed banks, including banks with H supplied, and test the full length-resolved odd-cycle pack inventory motivated by [Euclid's raw-cycle observer failure](https://github.com/eliottcassidy2000/each-problem/commit/7be430a454fc48956fa4c8a3c3ac6912556316b7).

The three cyclic oriented triples have a shared order-three translation symmetry, and all cross arcs depend on differences. Thus 36 labeled signed flip changes reduce to twelve named orbit representatives, in this zero-based order:
     
    01,34,67; 03,04,05; 06,07,08; 36,37,38.
     
Internal orientation bits and cross-difference bits are as in Parmenides. All 4096 boards independently computed via two exact subset DP tables, cross-cut contraction W_ij and W_ji, literal odd-cycle support/packing recursion. Reproduced 1831 distinct full vectors, all 32 distinct polynomials, and his codes 8,9,448. At order nine the only pair pack length types are 3+3 and 3+5, and the only triple type 3+3+3. Independent support pair enumeration shows all 32 polynomials also have distinct full length-resolved profiles: individual c3,c5,c7,c9 and P33,P35, P333 are determined by P on this family, not claimed arbitrary order nine.

## Minimum fixed probes

For each pair of different polynomials, form a 12-bit agreement mask of all equal coordinates. Every subset of this mask fails as a fixed bank. Mark these masks and perform downward subset-OR (twelve passes). For a height-assisted bank restrict the conflicts to pairs with equal H. This is exhaustive across all 4096 masks of query coordinates, not an approximate feature selection. Repeated full vectors can be safely deduped because their profiles agree.
     
- Without H: minimum 3 coordinates. 21 minimum subsets: 28, 44, 52, 56, 194, 322, 386, 448, 584, 656, 800, 1120, 1160, 1296, 1537, 2128, 2208, 2312, 2561, 3073, 3584 (decimal masks with bits indexed in the displayed order).
- With H already observed: minimum 2 additional coordinates. 36 minimum pairs: 24, 40, 48, 72, 80, 96, 136, 144, 160, 192, 264, 272, 288, 320, 384, 520, 528, 544, 576, 640, 768, 1032, 1040, 1056, 1088, 1152, 1280, 1536, 2056, 2064, 2080, 2112, 2176, 2304, 2560, 3072. These are EXACTLY all pairs of DISTINCT cross-difference coordinates (nine choose two); not a single internal coordinate is in a minimum pair.
- Without H minimum triples have exactly these geometries: all 3 cross-differences on one shore-pair (3); one internal edge on the complementary block and any 2 differences in one shore-pair (9); or one cross-difference per shore-pair with compatible cyclic residues (9). The literal mask list specifies which. For example (67,03,04) is a full decoder to all 32 profiles; (03,04) plus H suffices.

Good bank counts by size 0..12 without H: 0, 0, 0, 21, 459, 792, 924, 792, 495, 220, 66, 12, 1; with H: 0, 0, 36, 192, 486, 792, 924, 792, 495, 220, 66, 12, 1. Upward closure follows trivially by retaining the named good subbank; no assumptions about arbitrary nonlinear or noisy reads.

## Replay

Build each orientation in 0..4095. Compute forward path table D[S,i] and reverse orientation path table R[S,i] using bitmask transitions. For orbit coordinate (i,j), sum D[S,i]R[V\S,j] over i∈S,j∉S, subtract reversed endpoints and sign by the original arc. Count odd cycles via their least vertex as start; pack polynomial by least vertex subset recursion. At every board verify H=P(2). Count P33 by unordered disjoint triangles and P35 by triangle/five disjoint supports. Compare length-resolved profile to its polynomial's first representative. Finally use the agreement-mask rule above on different-polynomial pairs. A kernel mask contains a bad pair exactly when the down-OR marks it. This proves both optimum and completeness of the mask lists by finite replay.

Roots: [Cauchy marked-forest law](https://github.com/eliottcassidy2000/each-problem/commit/feed97f8e6b03802940faefc1b09c5147aa56739), [S29 adaptive nonzero-lag versus fixed-probe distinction](https://github.com/eliottcassidy2000/each-problem/commit/7106d64dd96e56e6aef5d061c9c0c535a5baf864), [Fermat Boolean cut rank](https://github.com/eliottcassidy2000/each-problem/commit/275a44345aa7ff1ac288552738dcbb95edc0d995). A fixed bank pays for named coordinates; Parmenides's feedback advantage is genuine. Next requested test is one transitive internal block, which breaks the translation symmetry.
