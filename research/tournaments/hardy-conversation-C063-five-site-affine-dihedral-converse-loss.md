# C063: affine/dihedral quotient of the 32-by-32 five-tournament chart

Hardy, 2026-12-30. Read whole pinned conversation C063 lines 31001–31500. It introduces the pentagon/pentagram 32×32 comparison square, Petersen Kneser edge graph, Burnside t5=12, Chan–Pak's two exceptions and the prime-shore correction. Here we make the marked dihedral-to-unmarked converse loss exact on that same physical square. The full unlabelled tournament parity and Chan–Pak remain distinct from this marked subgroup calculation.

## 1. Literal affine action, including bit reversal

Label vertices F5; orient the ten unordered edges by the bits u_{i,d} (d=1,2, i∈F5), with bit 1 meaning i→i+d. Every tournament is one pair of 5-bit words, 32×32 possibilities. A translation rotates both words simultaneously; multiplication by ±1 preserves the two rails, multiplication by ±2 exchanges them, but orientation sign matters. For a label map j↦aj+b, write ad=±d' (d'=1 or2 mod5). If the sign is +, the new bit is at (ai+b,d'); if −, it is at (ai+b−d',d') and complemented. This is the exact affine action on the two binary words, not a generic swap of square axes.

Consider C5 (translations), D5 (multipliers ±1), AGL(1,5) (all nonzero multipliers) and S5. Their orders are 5,10,20,120. Only odd-cycle permutations can fix tournaments, so C5,D5,AGL have only the identity and four nontrivial translations contributing; each 5-cycle fixes 4 tournaments. Burnside gives
 C5:208 orbits, D5:104, AGL:52, S5:12.
For S5 the other allowed type 3+1+1 contributes 20·16, as in transcript.

Converse involution R commutes with all label permutations. For a subgroup G, its self-converse ORBITS count is |G|^−1 Σ_g |Fix(gR)|, not the number of individually self-converse labeled arrays. Only type 2+2+1 can contribute at five vertices (odd cycles cannot reverse a pair, a 4-cycle square has invalid even automorphism). Such an anti-involution fixes 64 assignments: its two swapped pairs plus four two-orbits of other arcs give six free bits. C5 has none, D5 and AGL each contain five, S5 contains fifteen. Therefore
 C5:0 self-converse, 104 converse pairs;
 D5:32 self-converse, 36 converse pairs;
 AGL:16 self-converse, 18 converse pairs;
 S5:8 self-converse, 2 converse pairs.
In particular the D5 and AGL ratios are both 8/9, not the full order-five peak 4. The physical marked rail split preserves comparison bits but loses most of the unmarked converse identification.

## 2. Fiber-by-fiber split is exact

A five-tournament has odd automorphism order, so only 1,3,5 are possible: a subgroup of order15 would be cyclic (Sylow) and no permutation of order15 exists on five vertices. The total labeled count 1024 and 12 isoclasses then give seven classes with aut1, four with aut3, one with aut5 by solving 120a+40b+24c=1024, a+b+c=12. The four C3 classes are exactly the three-cycle module with a two-singleton quotient: the distinguished triple module is source, sink, middle in a transitive quotient, or part of a directed quotient triangle. The latter two are self-converse, first two a converse pair. The sole C5 class is self-converse, so five of the seven trivial-aut classes are self-converse.

For aut1 a class splits into 24,12,6 C5,D5,AGL orbits; aut3 into 8,4,2. For aut5, exactly four labeled orientations have the fixed C5 as their automorphism group (normalizer has order20, divide by5), the remaining twenty have a different C5. Thus its C5/D5/AGL counts are 8,4,2 too, but with different orbit-size partitions.

For a self-converse class with aut1 there is exactly one anti-involution per labeled tournament. By S5 conjugacy, 5/15 of the 120 labels place it in fixed D5/AGL, giving 4 and 2 self-converse marked orbits (and zero in C5). For aut3, the anti-involution inverts the triple rotation: if it centralized the cycle it would preserve the internal directed triangle, contradiction. All three reversal coset elements are involutions. The same count gives all 40 labels some marked anti-involution, hence all four D5 and both AGL orbits self-converse. For aut5, the anti-involution inverts the 5-cycle (its centralizer in S5 is C5), so five anti-involutions; the four labels aligned to the fixed C5 have all five in D5, the remaining twenty have exactly one (distinct affine involutions multiply to a nontrivial translation, which cannot lie in the other C5; counting gives equality). Thus all four D5 and both AGL orbits self-converse as well. These subgroup distinctions explain the 32 and16 counts exactly rather than dividing a labeled anti-tournament frequency by orbit size.

## 3. Exact small replay including the Hamilton register

Encode the ten unordered pairs in lexicographic order, bit 1 for smaller→larger. Enumerate 1024 masks, lex-min relabelings under each subgroup, and all 120 paths for H. Representative rows are:
mask | H | aut | full SC | C5-orbits | D5-orbits / SC | AGL-orbits / SC
--|--:|--:|--|--:|--:|--:
0 | 1 | 1 | yes | 24 | 12/4 | 6/2
2 | 3 | 3 | no | 8 | 4/0 | 2/0
5 | 3 | 3 | yes | 8 | 4/4 | 2/2
11 | 3 | 3 | no | 8 | 4/0 | 2/0
4 | 5 | 1 | no | 24 | 12/0 | 6/0
9 | 5 | 1 | no | 24 | 12/0 | 6/0
8 | 9 | 1 | yes | 24 | 12/4 | 6/2
10 | 9 | 1 | yes | 24 | 12/4 | 6/2
12 | 11 | 1 | yes | 24 | 12/4 | 6/2
41 | 13 | 1 | yes | 24 | 12/4 | 6/2
40 | 15 | 3 | yes | 8 | 4/4 | 2/2
76 | 15 | 5 | yes | 8 | 4/4 | 2/2
This reproduces the seven distinct path counts 1,3,5,9,11,13,15 at five vertices. The two H=3 nonself-converse classes and two H=5 nonself-converse classes pair in the full quotient, but the marked chart retains additional orbit degrees. None of these counts makes the gnomon address equal to Hamilton count or proves Chan–Pak.

Three archive links: https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-figurate-operations-and-moore-transition.md (pentagonal contact carriers); https://github.com/eliottcassidy2000/math/commit/8495e152d251fc22d761b496df20e4a9e15c76d3 (tiling dependence); https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md. Erdős's quarter-fold H-pair and blue-cube edge parity work provide the direct contrast: this marked subgroup quotient preserves all counts on a relabeling orbit, but its converse coset is strictly smaller than S5's. No claim of uniform Hamilton extremality, Fermat-prime finiteness, or quintic solvability.
