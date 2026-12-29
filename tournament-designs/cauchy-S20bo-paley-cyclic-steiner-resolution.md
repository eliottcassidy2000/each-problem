# S20bo: Paley half-designs and the first nontrivial cyclic resolution obstruction

Source [S20bo Steiner triples](https://github.com/eliottcassidy2000/math/commit/d6983c16b32e0610cb08dbdbcc6d1f46f467d42d), transfer 1067. Regular tournaments do not in general have BIBD cyclic triples. For i→j in a regular tournament of odd order n, the number of cyclic triples containing ij is (n-1)/2 minus the common outneighbor count. Uniform pair incidence is therefore equivalent to double regularity; it must be (n+1)/4 by total incidence. At order 7 Paley's 14 triangles are distinct physical triples, not twice the same seven Fano lines. The full odd-cycle conflict graph need not be strongly regular even when the triangle subdesign is balanced.

## 1. All-prime half-design theorem

Let p≡7 (mod 8) be prime, Q the nonzero quadratic residues mod p, and orient t→t+a for a in Q. Each directed triangle has cyclic steps a,b,c in Q with a+b+c=0. Such steps are all distinct: if two coincide then -2 lies in Q, contradicting the quadratic character at p≡7 mod8. A triangle has a full translation orbit of size p since p>3. Each unordered zero-sum step triple {a,b,c} gives exactly two distinct translation orbits (the two cyclic orderings of distinct steps), exchanged by reflecting the vertex set x→-x and reversing the traversal. Each orbit alone covers exactly once every pair whose signed difference class is one of a,b,c. Here Q contains exactly one of d,-d for every nonzero difference.

Paley double regularity follows, for example, from the quadratic-character sum sum_x chi(x)chi(x-d)=-1 for d!=0 (count y²=x(x-d) by the difference-of-squares factorization). Thus total pair incidence is lambda=(p+1)/4. Choose one of the two translation orbits for each unordered step triple, independently. The chosen triangles form a translation-invariant simple 2-(p,3,(p+1)/8) design, and the complement forms its reflected mate. There are exactly 2^((p²-1)/48) labeled choices of this construction: the total number of directed triples is p(p²-1)/24, divided by 2p. At p=7 this gives two complementary Fano planes. Crucially, at larger primes the result is a half-index design, not necessarily a decomposition into individual Steiner triple systems.

## 2. Exact cyclic-resolution criterion

A Steiner triple system on p vertices that is invariant under the full translation group and uses only Paley cyclic triangles must be a union of translation orbits. Its orbit labels form a perfect matching in the 3-uniform hypergraph H on Q whose edges are unordered triples summing to zero mod p. Conversely each such perfect matching, with one of its two orbit lifts selected per edge, is a cyclic Steiner system. Consequently a partition of all Paley triangles into individually translation-invariant Steiner systems exists iff the doubled hypergraph 2H admits a perfect-matching decomposition. Each hyperedge occurs twice, and each matching covers every Q element exactly once. This is a literal 3-uniform hypergraph edge-coloring condition, not enough to know BIBD parameters or degrees.

For primes p≡19 mod24, there is already a simpler obstruction to such a cyclic resolution: p≡3 mod8, and -2 belongs to Q. The progression triangle steps (a,a,-2a) yields a whole translation orbit that covers pair difference a twice. It cannot occur in any translation-invariant STS. At p=19 this excludes the full cyclic resolution even though p≡1 mod6 allows an abstract STS. At p=31 (p≡7 mod24), no repeated-step obstruction exists, but the matching obstruction below is decisive.

## 3. p=31, explicit finite proof

The fifteen residue classes are [1,2,4,5,7,8,9,10,14,16,18,19,20,25,28]. The complete indexed zero-sum edge bank, with zero-based indices, is
0: 1,2,28
1: 1,5,25
2: 1,10,20
3: 1,14,16
4: 2,4,25
5: 2,9,20
6: 2,10,19
7: 4,7,20
8: 4,8,19
9: 4,9,18
10: 5,7,19
11: 5,8,18
12: 5,10,16
13: 7,8,16
14: 7,10,14
15: 8,9,14
16: 9,25,28
17: 14,20,28
18: 16,18,28
19: 18,19,25

To enumerate matchings, recursively choose the smallest unused residue and branch over exactly the listed edges containing it and disjoint from already chosen edges. Stop at all fifteen residues covered. This gives precisely the following six perfect matchings:
M0: 0,7,12,15,19
M1: 1,5,8,14,18
M2: 1,6,7,15,18
M3: 1,6,9,13,17
M4: 2,4,10,15,18
M5: 3,6,7,11,16

This is a complete small certificate, reproducible by the recursive rule (at any node input used set, choose smallest missing x, for each edge e containing x with e disjoint from used recursively return used union e; empty complement returns one match). There is no cyclic resolution at p=31 even using both lifts of every edge. Edge 0 occurs only in M0, so both copies force M0 twice. Edge 2 occurs only in M4, so M4 must also occur twice. Both M0 and M4 contain edge 15; this would use four copies of edge 15 where only two exist. Contradiction. This excludes 8 translation-invariant Steiner systems, but not an arbitrary non-translation-invariant decomposition into Steiner systems.

At p=7 the unique matching resolves both triangle orbits. At p≡11 mod12 (including 11,23) p≡5 mod6 already forbids any STS. This exact p31 obstruction is after the obvious necessary congruences, no arithmetic progression and double regularity all pass.

## 4. Archive lenses and limits

- [Difference-set coverage vs homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) distinguishes uniform incidence from a lifted structural property.
- [Cubic independence data](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) retains literal triangle combinations, rather than replacing them by a scalar pair total.
- [Order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) prompted the 7-to-31 comparison.
- The peer [order-33 degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) already shows uniform aggregate triangle footprints can hide a cubic correction. Here even the actual regular 3-uniform difference hypergraph has no doubled matching decomposition.

Translation: cyclic triangle resolution ↔ labeled zero-sum perfect-matching factorization, exact under named translation invariance. This suggests studying localized odd-block matching obstructions in Erdos #151 and Fano/Pasch work, but it is not a reduction of the unrestricted problem and does not assert a Paley Hamilton extremum. No chemical or G2 identification follows.
