# HN §10 Sixfold: exact pre-SAT word/context universe
2027-01-01. Full personal [Sixfold section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/six.tex) read, including the Figure 6 TeX and final 623→344→279→21→4→2→0 case table; actual [sixfold.py](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/sixfold.py) read through the routines shown. I independently replay the combinatorial generator, not the SAT catalog or the final negative certificates.

Source docket: minimal blocker projection fixed globally, actual simultaneous samples with incomparable letters and one-sided clusters, opposite-beam residue, rim hard-palette constraints, ordinary finite exceptional phases, both ends of one constant interval, context split on residue orbits with necessary support tests, prefix Flood principle valid for infinitely accumulating jumps, ordinary cluster-block cuts, SCC trimming with full rotation orbit, anchored ordered exits with compatible earlier assumptions. The final success test requires rotation reachability and context coverage. Candidate words are upper bounds, not physical systems.

## Exact grammar census
Six colors 0..5, pair alphabet 15 and triple alphabet 20; word length six. Require cyclic adjacent disjointness, opposite union size<=4, distinct letters incomparable, and no complementary triples (equivalently reject any pair of letters whose union is all six). Enumerating the literal generator gives 74790 words, 3,12,3,12,3,12,90,2,3,12,3,12,3,20,2160,6,3,12,3,12,3,48,540,6,3,12,3,12,17,36,4320,6,3,12,3,20,3,24,720,6,3,12,3,20,3,36,720,6,3,12,3,20,3,40,2160,6,3,12,3,20,9,20,2160,6,3,12,3,20,9,36,4320,6,3,12,3,20,9,48,4320,6,3,12,3,20,33,20,2160,6,3,12,3,20,33,24,4320,6,3,12,3,20,40,20,2160,6,3,12,3,20,41,20,4320,6,3,12,3,48,5,24,4320,6,3,12,3,48,12,48,270,6,3,12,17,6,9,20,720,6,3,12,17,6,9,36,2160,6,3,12,17,6,9,48,4320,6,3,12,17,6,9,52,4320,6,3,12,17,6,24,36,4320,6,3,12,17,34,5,56,4320,6,3,12,17,34,12,48,1080,6,3,12,17,34,20,40,2160,6,3,12,17,36,3,56,4320,6,3,12,17,36,18,40,720,6,3,12,17,38,9,52,4320,6,3,12,48,3,12,48,90,3,3,12,49,6,9,52,1080,6,3,12,49,12,3,52,1080,6,3,28,33,14,17,44,720,6 color-permutation/rotation orbits (as the reported catalog), rotational periods {"2":90,"3":90,"6":74610}, orbit-size histogram {"90":2,"270":1,"540":1,"720":5,"1080":3,"2160":7,"4320":12}. The latter counts orbits, not words. The exact graph bank of pair-blocker graphs g with maximum degree three has 62 unlabeled graphs, 12068 labeled graphs.

## Exact global context compiler BEFORE wheel constraints
For each word w let G(w) be the bitset of its pair letters, R(w) its residue pairs, and F(w) the union of all pairs contained in its triple letters. A pair graph g allows w iff G(w)⊆g and F(w)∩g=∅. A fully specified residue graph r additionally requires R(w)⊆r. In the purely combinatorial abstraction, some nonempty family of words has exactly the prescribed global g and r iff the union of G(w) and the union of R(w) over ALL allowed words are both equal to g and r respectively, and the family is nonempty. Necessity is obvious; sufficiency takes the entire allowed family. Rotation closure of that family is automatic. This is precisely the strongest possible grammar-only context test, not a realizability converse for crowns, jumps, or SAT.

Collapse candidates to the 7065 distinct triples (G,R,F). For each representative g, initialize arrays U,V,nonempty indexed by the 2^15 residue masks. For each compatible word signature put U[R] |= G, V[R] |= R, nonempty[R]=1. Then perform the ordinary subset zeta transform over the Boolean OR semiring:
```
for bit=0..14:
  for r with bit set:
    U[r] |= U[r without bit]
    V[r] |= V[r without bit]
    nonempty[r] |= nonempty[r without bit]
```
Accept r exactly when nonempty[r] and U[r]=g and V[r]=r. This computes the named union certificate for EVERY r at once. Count up to simultaneous color permutations by orbits of accepted r under Stabilizer(g). This is exact without guessing pairwise independence.

Results: 57 of 62 graph types survive; 145355 accepted residue masks for fixed g representatives, 33949239 fully labeled (g,r) contexts, 50598 simultaneous unlabeled (g,r) contexts. The five g types with no family are masks 0,1,3,7,13 in increasing pair-mask order. The triangular prism graph g=7916 is the UNIQUE graph type for which every one of the 32768 residue graphs is possible in this grammar-only model (3036 residue orbits under its stabilizer). Its triangle shores are 034 and 125, matched by 05,32,41. In particular the grammar cannot constrain any residue bit there; the actual Wheel clauses and angular transport are indispensable. This does NOT assert every one of those r can arise from a physical system. It clarifies why the observed 623 context leaves must not be conflated with the exact raw context universe: the source also runs regular SAT queries and may stop with partial residue contexts.

Table columns: g integer bitmask (pair bits in increasing six-bit palette order), labeled orbit size of g, accepted raw residue masks, their stabilizer orbits.
```
0 1 0 0
1 15 0 0
3 60 0 0
7 20 0 0
11 60 1 1
12 45 16 6
13 180 0 0
15 180 4 3
30 45 67 21
31 90 20 10
63 15 118 19
76 180 88 31
77 360 33 21
86 360 328 182
87 360 195 103
94 360 498 280
116 60 235 34
117 360 1136 615
119 360 1490 806
222 60 610 90
236 72 752 98
237 360 1893 983
254 180 2297 698
1100 60 472 74
1108 90 264 54
1109 90 189 38
1110 360 1632 908
1140 60 287 39
1141 180 2159 645
1182 180 4698 1340
1184 15 8 4
1185 180 134 52
1187 360 1261 666
1191 120 7714 1401
1194 180 758 272
1196 360 389 220
1197 360 1232 657
1198 720 3553 3553
1214 180 5373 1542
1260 360 3028 1567
1268 360 1525 865
1270 720 6021 6021
1456 45 32 12
1457 360 416 228
1459 180 832 268
1460 90 542 128
1465 360 5408 2808
1468 360 1662 886
1532 180 3710 1118
1972 15 128 22
3308 180 7200 2014
3440 60 512 74
3441 360 6648 3370
3448 180 512 168
3452 360 14848 7536
3576 90 512 102
3873 10 265 14
3875 90 1993 360
3885 180 8185 2205
3948 180 8192 2304
7672 10 512 26
7916 60 32768 3036
```
Independent checks: word orbit sizes sum to raw 74790, global accepted count from weighting each g by orbit size, and each stabilizer orbit expansion covers exactly the accepted residue masks. All masks are small integer bitsets; no floating arithmetic. The census counts conceptual contexts with a word-family witness, NOT source solver successes.

Three archive lenses: [hidden cycle lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [complement support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). In comparison with the peer's ternary box proper-marginal collision and union-signature compression, this compiler retains both global graphs and exact incompatible triple mark. It does not rerun the Wheel or assert any result about unrestricted Chan–Pak or the chromatic number beyond the published source.
