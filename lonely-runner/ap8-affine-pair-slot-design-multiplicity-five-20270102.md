# AP8 affine symmetry obstruction and exact multiplicity threshold

2027-01-02 transfer 2458 (codex June22 S107, actual2194). Source [S107 code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_unital_pair_slot_realizability_codex_s107.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_unital_pair_slot_realizability_codex_s107.out) exclude S8-invariant 2-(28,4,1) on the edges of K8. We shrink the symmetry to the affine 3-cube AGL(3,2), still acting on those same pair slots. This is not a claim about all labelings or the Hermitian unital's own automorphism group.

## Fixed-point guard

In any 2-(28,4,1) the number of blocks through each point is9. For an automorphism of order2, fix a moved point x with partner x'. A block meeting the fixed set in >=2 points is invariant because the two fixed points determine it. It must then contain x' if it contains x, and is the unique block through x,x'. That block contains at most 2 fixed points. Thus the fixed set has size <=10 (each of the other eight blocks through x contains at most one fixed point). For an order3 automorphism, a block through moved x with >=2 fixed points would contain its full length-three orbit plus the two fixed points, impossible. Hence the fixed set has size<=9. As permutations on edges of K8 a transposition fixes 16 points and a 3-cycle fixes10; neither can be an automorphism of any such design. This strengthens the source obstruction without a full orbit census.

## Exact affine multiplicity law

Write the eight sites as F2^3. AGL(3,2) has three pair-of-edge orbits: incident edges (168), disjoint parallel edges with equal xor difference (42), and other disjoint edges (168). Transitivity follows by sending a basepoint and an ordered independent list of difference vectors to the corresponding list. For the third type, disjoint nonparallel edges with displacement independent of both directions are necessarily affinely independent: otherwise the two nonparallel lines in the common affine plane meet. The parallel type has two independent displacement/direction vectors.

For any orbit O of four-edge blocks, let b_i be the number of its six pairs of each type in one block. Its three pair loads are |O| b_i/(168,42,168) respectively. Loads are nonnegative integers by transitivity. A simple invariant 2-(28,4,lambda) is precisely a subset of orbits with load sum (lambda,lambda,lambda). Such a design has 63 lambda blocks by double counting.

Enumerate all C(28,4)=20475 four-edge subsets using bitmasks. Form each orbit by breadth-first closure under coordinate translations x->x xor 2^i and six elementary shears x->x xor (bit_j(x)2^i), i!=j. These generate AGL by Gaussian elimination. Sort edges lexicographically and take the least unvisited mask in lexicographic edge-combination order as representative. The 37 orbits have size histogram {"7":1,"42":2,"56":2,"168":4,"224":2,"336":7,"672":13,"1344":6}. Full table (size; representative edges; within-block bins; three integer loads):

0: 224; [[0,1],[0,2],[0,3],[0,4]]; [6,0,0]; [8,0,0]
1: 168; [[0,1],[0,2],[0,3],[1,2]]; [5,1,0]; [5,4,0]
2: 672; [[0,1],[0,2],[0,3],[1,4]]; [4,0,2]; [16,0,8]
3: 336; [[0,1],[0,2],[0,3],[4,5]]; [3,1,2]; [6,8,4]
4: 56; [[0,1],[0,2],[0,4],[0,7]]; [6,0,0]; [2,0,0]
5: 672; [[0,1],[0,2],[0,4],[1,2]]; [5,0,1]; [20,0,4]
6: 1344; [[0,1],[0,2],[0,4],[1,3]]; [4,1,1]; [32,32,8]
7: 672; [[0,1],[0,2],[0,4],[1,6]]; [4,0,2]; [16,0,8]
8: 672; [[0,1],[0,2],[0,4],[1,7]]; [4,0,2]; [16,0,8]
9: 672; [[0,1],[0,2],[0,4],[3,5]]; [3,0,3]; [12,0,12]
10: 672; [[0,1],[0,2],[0,4],[3,7]]; [3,1,2]; [12,16,8]
11: 224; [[0,1],[0,2],[1,2],[3,4]]; [3,0,3]; [4,0,4]
12: 336; [[0,1],[0,2],[1,2],[4,5]]; [3,1,2]; [6,8,4]
13: 42; [[0,1],[0,2],[1,3],[2,3]]; [4,2,0]; [1,2,0]
14: 1344; [[0,1],[0,2],[1,3],[2,4]]; [3,1,2]; [24,32,16]
15: 336; [[0,1],[0,2],[1,3],[4,5]]; [2,2,2]; [4,16,4]
16: 336; [[0,1],[0,2],[1,3],[4,6]]; [2,3,1]; [4,24,2]
17: 336; [[0,1],[0,2],[1,3],[4,7]]; [2,1,3]; [4,8,6]
18: 168; [[0,1],[0,2],[1,4],[2,4]]; [4,0,2]; [4,0,2]
19: 1344; [[0,1],[0,2],[1,4],[2,5]]; [3,0,3]; [24,0,24]
20: 672; [[0,1],[0,2],[1,4],[2,7]]; [3,1,2]; [12,16,8]
21: 672; [[0,1],[0,2],[1,4],[3,5]]; [2,0,4]; [8,0,16]
22: 1344; [[0,1],[0,2],[1,4],[3,6]]; [2,1,3]; [16,32,24]
23: 1344; [[0,1],[0,2],[1,4],[3,7]]; [2,0,4]; [16,0,32]
24: 672; [[0,1],[0,2],[1,4],[6,7]]; [2,1,3]; [8,16,12]
25: 672; [[0,1],[0,2],[3,4],[3,5]]; [2,0,4]; [8,0,16]
26: 168; [[0,1],[0,2],[3,4],[3,7]]; [2,0,4]; [2,0,4]
27: 672; [[0,1],[0,2],[3,4],[4,5]]; [2,1,3]; [8,16,12]
28: 672; [[0,1],[0,2],[3,4],[5,6]]; [1,0,5]; [4,0,20]
29: 1344; [[0,1],[0,2],[3,4],[5,7]]; [1,1,4]; [8,32,32]
30: 336; [[0,1],[0,2],[4,5],[4,6]]; [2,2,2]; [4,16,4]
31: 672; [[0,1],[0,2],[4,5],[4,7]]; [2,1,3]; [8,16,12]
32: 336; [[0,1],[0,2],[4,5],[6,7]]; [1,3,2]; [2,24,4]
33: 168; [[0,1],[0,2],[4,7],[5,6]]; [1,1,4]; [1,4,4]
34: 7; [[0,1],[2,3],[4,5],[6,7]]; [0,6,0]; [0,1,0]
35: 42; [[0,1],[2,3],[4,6],[5,7]]; [0,2,4]; [0,2,1]
36: 56; [[0,1],[2,4],[3,6],[5,7]]; [0,0,6]; [0,0,2]

For lambda1 the only orbit whose three loads are all <=1 is the set of seven direction matchings, with load (0,1,0); no solution. For general lambda, start set D={(0,0,0)}; for each orbit of load a, add all old vectors d+a with all coordinates <=lambda, never reusing an orbit. Test diagonal target. Exact DP for lambda1,2,3,4 fails, lambda5 succeeds. One witness is the union of these four orbits (size; representative; loads):
224; [[0,1],[0,2],[1,2],[3,4]]; [4,0,4]
42; [[0,1],[0,2],[1,3],[2,3]]; [1,2,0]
7; [[0,1],[2,3],[4,5],[6,7]]; [0,1,0]
42; [[0,1],[2,3],[4,6],[5,7]]; [0,2,1]
It has 315 blocks. Thus the minimum positive multiplicity of an AGL-invariant *simple* design is 5. Weighted invariance is different: put weight 1/2 on the 56-block orbit of stars with four xor differences summing to zero (representative [01,02,04,07], load (2,0,0)), weight1 on the seven direction matchings (0,1,0), and weight1/2 on the 56-block all-different-direction matching orbit (0,0,2). The loads sum to (1,1,1), so an affine-invariant rational tight-frame realization exists, but no simple one. Repeating blocks gives integer multiplicity2 (and is not a simple design). All proof statements concern abstract pair slots; not an LRC physical realization or global proof.

Connections: [literal boundary constraints](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [Frobenius rank vs gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The difference between a fractional tight frame and a literal design is an exact multiplicity threshold, not an analogy.
