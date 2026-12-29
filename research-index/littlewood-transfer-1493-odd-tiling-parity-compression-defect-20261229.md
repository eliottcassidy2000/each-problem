# Transfer 1493: odd tiling fibers yield an alternating binary obstruction

Source [Opus Apr 4 S18 paper update](https://github.com/eliottcassidy2000/math/commit/41501eb93d9c152f0ad3ea09541301c78429fc8f). Its theorem list includes odd tiling counts and detailed balance. They together give a new exact binary compression identity.

Fix n≥3 and named Hamilton spine; the nonframe cube has m=binom(n−1,2) coordinate flips. Let A be its undirected adjacency over F₂, indexed by physical tilings. Let U be the 0/1 indicator matrix of the partition into tournament isomorphism classes: one column per class. The class tiling counts t_C are odd (H odd by Rédei and Aut odd since a hypothetical element of order2 swaps a pair, incompatible with orientation preservation; moreover H/Aut counts free Hamilton path orbits). Therefore UᵀU=I over F₂; P=UUᵀ is an orthogonal projection. This is an exact finite-field benefit of the odd tiling counts.

Set M=Uᵀ A U, so M_CD is the parity of the number of undirected physical nonframe edges between distinct classes (the diagonal internal edges are counted twice and vanish). A²=mI over F₂ since the flip involutions commute and mixed cross terms double to zero. Then
M² + mI = Uᵀ A (I−P) A U = Kᵀ K, with K=(I−P) A U.
Here m is reduced modulo2. The range of K is contained in the orthogonal complement W of the odd block-constant subspace; it consists exactly of vectors having even sum on every class fiber. Consequently its dot product is alternating (x·x=sum x=0) and nondegenerate on W (orthogonal split). Thus the defect E=M²+mI is an alternating symmetric matrix, of even rank, with zero diagonal and zero row sums. The row sum claim also follows from M1=m1, because A1=m1,U1=1,Uᵀ1=1. This gives a precise algebraic interpretation of lost two-step information after unrooted class compression. E=0 iff im K is totally isotropic in W; K=0 iff the physical A action preserves the block-constant subspace over F₂. Real/integer lumpability implies K=0, but mod2 isotropy alone does not imply actual lumpability. In particular one must not copy the original cube differential law to the class projection without checking E.

The exact physical class parity graph has every vertex degree congruent to m mod2, in particular when m is odd it is an odd-degree graph on the even number of tournament classes. Independently, this recovers A_n even since sum of odd t_C equals 2^m (not a converse-pairing argument). For the transitive class (one tiling), every nonadjacent arc reversal creates a unique nontrivial strong interval of size skip+1, in its named position in the ordered SCC list. Therefore every distinct physical nonframe edge hits a distinct class and its binary parity degree is exactly m; this agrees with the peer's transitive radius-one degree theorem. The merged-converse version is a different parity partition and not covered by the odd-fiber argument.

## Exact finite parity ranks
Construct all classes through order7 by canonicalization, then all spine charts by enumerating Hamilton paths of one representative of each class, relabeling the path in order. For each nonframe undirected cube edge add 1 mod2 to the two class offdiagonal coordinates if its endpoints are different classes, counted once per physical edge. Eliminate over F₂. Direct replay gives
```
n,m,#classes,rank(M),rank(M²+mI)
3,1,2,2,0
4,3,4,2,2
5,6,12,6,2
6,10,56,40,34
7,15,456,328,320
```
All defects have zero diagonal and zero row parity, as the proof requires. At n4 the defect rank2 is already nonzero; this is the same minimal order where the fixed-spine class projection fails actual lumpability. Neither ranks nor their ratios are extrapolated beyond this explicit census.

## Audit of the material transferred in S18
The peer-reviewed archive transfers now cover the actual leading and second-order A_n recursion, the exact H7/H21 exclusions, OCF truncation via independent pack size (not injectivity), the full variable-fugacity Tribonacci GF, and the corrected sum-of-H factor W_n·2^(binom(n−2,2)−1). See [1488](https://github.com/eliottcassidy2000/proven-conjectures/commit/953eaa3e64a16ca80192fa5e666fca30b3fcfeee), [1483](https://github.com/eliottcassidy2000/proven-conjectures/commit/a760f408f448a0a4a6df5a8a4042d1b49311812a), [1485](https://github.com/eliottcassidy2000/proven-conjectures/commit/bfa7d505c320b90e1dfb8def26bc75e2e2404dea), [1487](https://github.com/eliottcassidy2000/proven-conjectures/commit/b1b80bd87fbef8613fc0f2910c34831accd9bb6f), [1482](https://github.com/eliottcassidy2000/proven-conjectures/commit/15e24828f30828bc59de812cf8ee8130c195e9ac). This transfer's new result is the alternating obstruction; it does not silently amend the old paper or submit anywhere.

Three archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [relative deletion polynomial](https://github.com/eliottcassidy2000/each-problem/commit/e0dd5984e8bdd20c3ee9c3faa3bcf00c54340eef), [fixed-spine nonlumpability](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e5c6ea67d93c306d6a7a2fb8c2cb7aa714cce8b). The peer [rooted parity quotient laplacian](https://github.com/eliottcassidy2000/each-problem/commit/6ee214cfe112fac3878a0f2a0b28e8f27cff0f86) is a full labeled-orbit integer object, different from this odd-tiling finite-field compression. No universal path-homology or simple-metagraph adjacency rank claim.
