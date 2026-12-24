# Nonuniform order-nine probe: unknown cyclic/transitive type costs one adaptive rung

Continues [Parmenides's designated transitive block census](https://github.com/eliottcassidy2000/each-problem/commit/027f741026b59fe2a1cd5061f40653d1005193a0), independently reproducing his 12,288 TT cases, 70 polynomials and a two-adaptive-read versus three-fixed gap. New result: if the first block may be either TT3 or C3 and its internal type is NOT supplied, the worst-case adaptive depth becomes exactly THREE, even though each class separately costs two. A *single type bit* recovers the original feedback saving.

## Exact expanded family

Blocks are triples g=0,1,2. For block0 use arbitrary bits 0,1,2 on arcs 0→1,1→2,2→0 (bits 000,111 cyclic; six other words transitive). For block1,2 one cyclic orientation bit each at positions3,4. For the three block pairs, cross arcs depend on y−x mod3, chosen by bits5..13. This gives all 16,384 boards, of which 12,288 have TT block0, 4096 have C block0. 7,543 exact distinct full labeled flip vectors, no different-polynomial collisions; 102 polynomials in the union. Within TT alone there are 5,712 vectors and 70 polynomials. All H verified against P(2).

All 36 literal unordered edge positions are allowed as probes. For each family and each candidate first probe, group boards by its value. For every bucket with more than one polynomial, try all 36 candidate second probes. If any splits by polynomial it supplies that bucket's feedback continuation. Otherwise try a two-level tree on the bucket by the same exact recursion. This is complete for worst-case depth 2 and 3, not a greedy policy. Fixed banks are checked separately by literal tuple keys.

- Unknown type, union: no first probe permits worst-case two reads; every first probe permits a depth-three tree. Exactly 135 fixed triples work, zero fixed pairs. Example fixed bank 01,36,48.
- TT type known, orientation unknown: adaptive minimum two, exactly 33 of 36 initial edges permit it (only the three internal TT edges fail), and 2106 fixed triples work, zero pairs. This matches the concurrent Parmenides observation and extends it to all root positions.
- TT type and one orientation code (001) known: 34 of 36 initial edges permit depth two; 4332 fixed triples work, zero pairs.

## One literal mixed-type cell explains the cost of no side information

For first read 03, every output except 32 either identifies the polynomial or admits a single further read. The 32 bucket has 96 labeled boards (48 unique full-vector representatives) and six polynomials, equally split by type in number of boards:
     
    cyclic : 1+685z+312z²+12z³; 1+694z+309z²+6z³
    TT : 1+360z+136z²+5z³; 1+654z+263z²+9z³;
         1+673z+254z²+11z³; 1+781z+332z²+14z³
     
The second read 06 separates all but its own value32. In that one residual cell, exactly eight labeled boards, both types, two polynomials remain:
     
    TT: 1+673z+254z²+11z³ (example code4709),
    cyclic: 1+694z+309z²+6z³ (example code5304).
     
A third read on 01 separates the cell, and so would the type bit. On the full uniform labeled family, this policy uses one read on 2460 boards, two on 13916, and three on eight, for exact mean 7579/4096 (not claimed optimal mean). Thus the additional worst-case cost is a small *cross-type* ambiguity, not an intrinsic larger packing profile within either class.

The four root-edge classes under relabeling give the following worst residual certificate when only two reads are allowed: internal block0 first value0 (18 profiles,760 distinct full-vector reps); block0-to-other first value32 (six profiles,48 reps); internal cyclic block first value24 (three profiles,48 reps); between cyclic blocks first value0 (eight profiles,160 reps). These are four root-edge types; the last sweep confirms each of all36 roots individually. For each such bucket no single edge probe separates all profiles. Therefore the depth 3 lower bound is exact, not inferred simply from loss of symmetry.

## Replay and links

Use same DP / support cycles / packing convolution as [the all-cyclic minimum-bank census](https://github.com/eliottcassidy2000/each-problem/commit/37810085bf1317803f618cf3eb20b22a7e40168e), now taking all36 literal coordinates instead of twelve orbit representatives. Enumerate all 630 fixed pairs and 7140 triples in each family. For each first edge partition by value; a bucket can finish in one read iff some edge partition is polynomial-constant. If not, check every second candidate whose subbuckets have that property. These finite loops establish the optimum. Exact read tuple and polynomial keys are integers; no probabilistic hash.

Three roots: Shannon's [rotational gauge quotient](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668), [same-wall lag scan](https://github.com/eliottcassidy2000/each-problem/commit/7106d64dd96e56e6aef5d061c9c0c535a5baf864), [Cauchy's marked-forest discrepancy law](https://github.com/eliottcassidy2000/each-problem/commit/feed97f8e6b03802940faefc1b09c5147aa56739). This isolates missing local type information, not arbitrary order-nine recovery. A named type bit is side information, not a free physical flip query.
