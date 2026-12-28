# The exact first composite constructible circulant tournament seam

Conversation rotation pass 81, chunk 65 lines 23740–24226, links the squarefree floor balance at 15, the 3×5 spectral parameter, and the archived prime-order rigidity theorem. The following classifies the full automorphism groups and counts of **labeled connection sets** at every product of two distinct Fermat primes; not a claim about the existence of a new Fermat prime or a Moore graph.

Let p,q be distinct odd primes with p−1,q−1 powers of two. Let T be a circulant tournament on Z/(pq), with one connection-set bit per antipodal nonzero pair. All multiplicative symmetries are trivial, since the unit group has power-of-two order and tournament automorphism groups have odd order. Nevertheless full automorphism groups need not be just translations.

**Theorem.** Every such tournament has exactly one of the following three possibilities:
- translation group C_(pq) only;
- a lexicographic product with q outer vertices and p inner vertices, both prime circulant tournaments, full automorphism group C_p wr C_q of order p^q q;
- the analogous p outer, q inner lexicographic product, full group C_q wr C_p of order q^p p.

Each lexicographic type occurs on exactly 2^((p+q−2)/2) labeled connection sets. Consequently the number of rigid connection sets is
2^((pq−1)/2) − 2^((p+q)/2).
The fraction of nonrigid connection sets is exactly 2^((p+q−pq+1)/2). At p=3,q=5, the 128 labeled circulants split as 112 rigid, 8 with order 375, and 8 with order 1215.

## Proof

1. An automorphism which has order two would exchange a pair of vertices, reversing their arc. Thus no such involution exists, and by Cauchy's theorem the full group G has odd order. Use the classical [Feit–Thompson odd-order theorem](https://msp.org/pjm/1963/13-3/pjm-v13-n3-p.pdf#page=3) to obtain solvability. The translation group is transitive. A primitive finite solvable group has prime-power degree: a minimal nontrivial normal subgroup is elementary abelian; its orbits form an invariant partition, so it is transitive; an abelian faithful transitive action is regular. Since pq is not a prime power, G is imprimitive.

2. Every block partition invariant under the regular translations consists of cosets of a subgroup (the block containing zero is a subgroup). There are two nontrivial possibilities, with blocks of size p or q. By interchange suppose p. In CRT coordinates (a,b)∈Z_p×Z_q the blocks are fibers of b. The induced block permutation group has odd order, is transitive of prime degree q, and is solvable. The same minimal-normal argument now gives its normal regular C_q, with point stabilizer embedded in C_(q−1): a group normalizing the regular cyclic translations is affine. Since q−1 is a power of two, that stabilizer must be trivial, so the quotient group is exactly C_q.

3. The kernel fixing all q blocks restricts in each block to an orientation-preserving permutation group of odd order containing the full C_p translation group. The prime-degree argument on p forces each restriction to be a translation. Therefore kernel elements are shifts a↦a+t_b, with a named vector (t_b)∈Z_p^q. The original diagonal shifts belong to the kernel.

4. For a nonzero outer difference d∈Z_q, define f_d(a)∈{0,1} as the orientation bit for difference (a,d) of the connection set. A kernel shift preserves all such arcs iff
f_d(a+t_(b+d)−t_b)=f_d(a) for every a,b.
If f_d is a nonconstant binary function, since p is prime it has no nonzero translation period. Therefore t_(b+d)=t_b for all b. Since d generates Z_q, all t_b are equal. In this case the kernel is diagonal C_p, G has order pq, and the original translations exhaust G. This is the decisive named cross-contact test.

If every f_d is constant, the connection set describes precisely the lexicographic product of a q-vertex circulant outer tournament by a p-vertex inner circulant tournament. Then all shifts t_b independently preserve orientations, hence the kernel is C_p^q, and the quotient C_q is already implemented by outer translations. Thus G is exactly C_p wr C_q. Interchanging p,q gives the other possibility.

5. For each lexicographic type there are (q−1)/2 independent outer difference bits and (p−1)/2 inner bits. The two types are disjoint: if uniformity held on both families of blocks, each difference (a,b) with both coordinates nonzero would have an orientation depending only on a and also only on b. Fixing b and taking a and −a contradicts the negation relation of the outer tournament on Z_p. Subtract the disjoint counts from all 2^((pq−1)/2) bits.

## Unlabeled count and first 15-site seam

In the rigid case, an isomorphism between two circulants conjugates their full regular translation groups to each other; hence it is affine, and the labeled multiplier action is free. In a nonrigid lexicographic case, the automorphism order distinguishes which block size is used. Its unique invariant nontrivial block partition is the outer one: the alternative coset grid is not invariant under independent inner translations. An isomorphism preserves this partition and induces isomorphisms of the inner and outer tournaments. At Fermat prime orders those isomorphisms are affine by the preceding normal-regular argument, so the number of nonrigid isomorphism classes is 2·2^((p−1)/2)/(p−1)·2^((q−1)/2)/(q−1). The total simplifies to 2^((pq−1)/2)/((p−1)(q−1)). Thus at 15 the 16 ordinary classes consist of 14 rigid and two lexicographic. The known general theory of vertex-transitive tournaments of order pq predates this note ([primary paper](https://www.sciencedirect.com/science/article/pii/S0012365X10004851)); the proof here is a special-case derivation for the constructible axis, without a priority claim.

## Literal finite replay
For all 128 circulant masks at n=15, found every automorphism fixing zero by backtracking bijections preserving each previously assigned arc and pair common-outneighbor count. The census of stabilizer orders was {1:112, 25:8, 81:8}, with zero mismatches to the CRT criterion and 5,864 recursive nodes. The group order is 15 times the stabilizer. The two lexicographic sectors have independent inner shifts; they are not multiplier symmetries. No finite cutoff is used in the theorem.

## Cross-project interpretation
- [THM-4644](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md): the prime-level rigidity is valid; compositing two such primes creates nonaffine kernel shifts.
- [Two intact readings](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan-pak-two-intact-readings.md): a single nonconstant named cross-shore row forces every independent shift to agree; losing the mark would lose exactly this coupling.
- [Odd floor-function law](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/collatz_mod6_20260917_floor_sums_odd_functions.md): squarefree composite 15 retains the cubic baseline yet paired incidences make the defect 32. Here the analogous distinction is unit-group rigidity vs literal automorphism rigidity, not an implication from 32 to the group count.
The team's [odd-field marked affine tomography](https://github.com/eliottcassidy2000/proven-conjectures/commit/0b20a32a493350821288e0e322fc93c1b841d2be) has the same need to retain physical directions rather than aggregate rotations. A prime cyclic difference joins every outer fiber; with composite outer order it may only join a proper coset family.

Next: for a product of three distinct Fermat primes, distinguish the subgroups generated by mixed outer differences and characterize whether kernel shifts can survive on disconnected outer cosets. The p×q result does not prove Fermat finiteness, Chan–Pak, or existence/nonexistence of Moore57.
