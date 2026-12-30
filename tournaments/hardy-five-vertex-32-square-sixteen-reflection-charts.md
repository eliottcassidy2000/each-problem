# The 32×32 tournament universe contains literal 8×8 reflection squares

The five-vertex tournament chart is not just 1024 points. It has a natural geometry tying the pentagon/pentagram partition of K5 to the sevenfold research themes of named vs unmarked, 3/5 symmetry, aliquot 1024→1023, and the old 64-cell tile. This is a finite marked theorem, not a realization of the missing Chan–Pak counts.

## 1. The full 32×32 chart and its 52 marked objects

Label the vertices by Z/5. The five unoriented edges represented by i→i+1 form a pentagon and those represented by i→i+2 a pentagram. Together they are all ten edges, so orientations are two independent 5-bit words, a 32×32 chart.

Let G=AGL(1,5) consist of i→ai+b, a≠0. It is precisely the group preserving the unordered complementary pair of undirected 5-cycles: the pair has 20 stabilizing permutations, since each of the 12 unoriented Hamilton cycles of K5 has one complement, so there are 6 possible unordered complementary pairs and 120/6=20. Every affine label map preserves the pair and there are 20 of them.

Burnside gives exactly 52 orbits: identity fixes 1024 charts, each of the four nonidentity translations fixes 4 (each 5-bit word constant), and every a≠1 has even order or an even-order power, so fixes no tournament. Hence (1024+16)/20=52. Only translation stabilizers can be nontrivial; the four constant-word charts are a single orbit of size4 (multipliers act transitively), leaving 51 orbits of size20. These are tournaments with a marked complementary cycle pair, not the 12 unmarked isomorphism classes.

## 2. A fixed reflection yields the 8×8 sidecar

For reflection i→−i+b, combine its relabeling with reversing every arc. Each step-size word becomes a reflected palindrome: the permutation on its five slots has one fixed slot and two transpositions, leaving three independent bits. Thus the fixed locus is a literal 8×8=64 subchart of the 32×32 universe. A reflection acts on the pentagon and pentagram separately; the global converse cancels the reversed reference orientation.

The five affine reflections have pairwise intersection exactly the same four constant-word charts (the product of two distinct reflections is a nonzero translation). All intersections of two or more such squares are therefore that four-element set. Their union has 5·(64−4)+4=304 charts. The G-orbit part consists of one orbit of size 4 and 15 full orbits of size20. So exactly 16 of the 52 marked objects are self-converse, and the other 36 form 18 converse pairs; the converse quotient has 34 objects.

## 3. Full S5 overlap law: 2→3→5 gives 0→8→4

There are fifteen reversing involutions on five vertices (cycle type 2+2+1); every anti-automorphism of a tournament of order five has that type. Indeed every automorphism has odd order (an involution would swap an oriented edge), so a reversing permutation has order twice an odd number. The only possible larger even order in S5 is 6, type3+2; its cube fixes three vertices and cannot reverse their triangle. Order2 with three fixed vertices is also impossible.

Each of the fifteen involutions fixes a 64-element reversal locus as above after relabeling. The pair products have orders 2,3,5. If order2, the shared locus is empty (it would supply an even-order automorphism). If order3, the common tournament must have a cyclic triple and two fixed sites for the order-three automorphism. The two involutions act as transpositions on the triple and swap the two fixed sites. The common orientations have 2 choices for the cyclic triple, 2 for the edge between fixed sites, and 2 for the complementary uniform cross-directions: exactly 8. If order5 the common tournament is circulant, determined by the two constant bits on the complementary cycles; all four satisfy the anti-reflections. This gives exactly 4.

For each reflection σ, the two others with the same fixed vertex give order2. Of the other three involutions fixing a different specified vertex, exactly one shares a transposition with σ and gives order3; the remaining two give order5. Hence among unordered pairs the overlap counts are:
| order of product | pairs | shared labeled tournaments |
|---|---:|---:|
| 2 | 15 | 0 |
| 3 | 30 | 8 |
| 5 | 60 | 4 |

Each self-converse tournament has precisely |Aut(T)| reversing permutations, constituting one coset of its automorphism group, and every reversing permutation has the described involution type. Its anti-involutions each preserve exactly two of the six complementary cycle decompositions: double count 6·5 pairs of a decomposition and its preserving anti-involution, divide by fifteen conjugate involutions. On any marked self-converse orbit of decompositions, each decomposition is preserved by as many reversing maps as its automorphism stabilizer, so the incidence count per orbit is |Aut(T)|. Consequently **each self-converse unmarked type has exactly TWO self-converse marked objects**, irrespective of stabilizer order. There are eight self-converse unmarked types, so this explains the 16 marked types without assuming a bijection between fixed-mask counts and unmarked types.

## 4. Hamilton counts and the 64 tile

The twelve unmarked types have automorphism orders 1 (7 types), 3 (4 types), and 5 (1 type). Their 52 marked objects split respectively as 42,8,2. This also follows because Aut(T) acts on the six complementary decompositions; order3 groups act freely (G has no element of order3), and order5 has one fixed decomposition and a five-orbit.

The complete 1024-mask replay gives the multiplicity distribution of a mask in the fifteen anti-reflection subboards: 320 in zero, 600 in one, 80 in three, 24 in five. Thus exactly 704 labeled tournaments are self-converse; their incidence count is 15·64=960. Within ANY single marked 64-cell reflection subchart the Hamilton count histogram is:
| H | 1 | 3 | 9 | 11 | 13 | 15 |
| multiplicity | 8 | 8 | 16 | 8 | 8 | 16 |
This distinguishes a 64-cell shape from a single Hamilton count or a 64-class quotient. The exceptional 11 here is a literal physical path count, not the level-11 newform. The field chart F32² discussed by Hadamard gives a different norm register; this reflection sidecar retains actual cycles and anti-automorphisms. The two fixed subchart bits are not presumed linear in a chosen field normal basis.

Verification: all 1024 masks under all 120 permutations, all 20 affine maps, all fifteen reversing involutions and all 105 pair intersections; exact subset/permutation path counts; no extrapolation beyond five vertices. In the reference chart the ten slots are (i,i+d) in lexicographic (d,i) order for d=1,2 and i=0,…,4; use the least binary-mask representative for canonicalization. The 12 (canonical mask, aut, H, marked orbit count, marked self-converse count) rows are:
* (0, 5, 15, 2, 2)
* (1, 1, 13, 6, 2)
* (3, 3, 15, 2, 2)
* (5, 1, 9, 6, 2)
* (11, 1, 9, 6, 2)
* (15, 1, 11, 6, 2)
* (33, 1, 5, 6, 0)
* (34, 1, 5, 6, 0)
* (35, 3, 3, 2, 2)
* (41, 3, 3, 2, 0)
* (42, 3, 3, 2, 0)
* (43, 1, 1, 6, 2)

Prior lenses: [two 64 tiling cubes](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The exact 0,8,4 overlap is a finite instance of the odd-prime symmetry seam rather than a numerical analogy. It relates the 32-square request to an 8-square bank while preserving the group action that is lost by ordinary unmarked counts. No unrestricted Chan–Pak proof follows.
