# kind-pasteur 2026-11-07 S16: even self-converse next-bit degree is exactly m-1

Archived [THM-4922](https://github.com/eliottcassidy2000/math/blob/cd8761ba12/01-canon/theorems/THM-4922-first-creators-of-hamiltonian-path-counts-converse-fibers-endpoint-genealogy.md) proves exact balance modulo4 for odd-order self-converse classes, and asks for an even-order analogue. The old THM-791 gives H=1 mod4 at even order. We show that the **next** bit is not generally balanced, and has an exact all-order physical degree obstruction.

## Theorem A (finite even-class census)

For 2,4,6,8 vertices the counts of self-converse isomorphism classes with H=1 and H=5 modulo8 are respectively

    n=2: (1,0)
    n=4: (1,1)
    n=6: (6,6)
    n=8: (82,94).

Thus the tempting next-bit balance already fails at n=8. For the fixed anti-involution marked labeled bank, the respective counts are (2,0), (8,8), (256,256), (30208,35328); class and marked weights are distinct.

## Theorem B (all-order sharp degree)

Fix an anti-involution sigma swapping the m pairs of an even self-converse tournament on 2m vertices. Hold all cross-pair arcs fixed. Vary the m orientation bits of arcs within the pairs. The Boolean function (H-1)/4 mod2 of these internal bits has multilinear degree at most m-1. For every m>=2 there exists a cross-pair board attaining that degree. In fact the mixed derivative in all internal bits except a given pair can be nonzero for arbitrarily large m.

The degree concerns the internal pair bits with fixed external marks, not arbitrary arc flips or the full Boolean array.

## Proof of B

Use the archive's odd-cycle formula H=sum_F 2^|F| over vertex-disjoint collections of directed odd cycles. Modulo8 only zero, one, and two-cycle collections contribute. Applying sigma and reversing cycle direction gives an involution on odd directed cycles. No odd cycle can be fixed, because a reversing involution of an odd cycle would fix one vertex, but sigma has none. The c one-cycle objects therefore occur in pairs; H=1+2c+4p mod8, where p is the number of disjoint two-cycle collections. A two-cycle collection is fixed iff it is the pair (C,sigma(C)) with disjoint supports. Consequently

    (H-1)/4 mod2 = parity of sigma-orbits of odd cycles whose supports intersect their images.    (1)

A cycle-orbit term is a product of orientation literals for internal pair arcs used. Any odd cycle contains at most m-1 whole pairs, so the Boolean multilinear degree is at most m-1.

To attain the bound, take a distinguished omitted pair 0, with remaining pairs 1,...,r, r=m-1. Write i_a for endpoint a in pair i, a in {0,1}. For distinct pairs set

    M_ij[a,b] = [ i_(1-a) -> j_b ].

The anti-invariance and tournament conditions say M_ji=M_ij^T, and M_ij[1-a,1-b]=1-M_ij[a,b]. In particular we can choose a matrix constraining exactly one of its coordinates to one value, i.e. M_ij[a,b]=[a=0] or [b=0], and extend by transpose. These are genuine cross-pair arc boards.

The mixed coefficient on internal bits of all pairs 1,...,r receives only contributions from odd cycles containing each of those internal arcs. Such cycles must have length 2m-1 and use exactly one vertex of pair 0. Each sigma-orbit in (1) contains exactly one representative using 0_0. Reading that cycle from 0_0 gives an ordering of the r contiguous doubled-pair blocks; for each block choose its first endpoint a_i. For the top mixed coefficient, either internal orientation is counted with coefficient 1, so the crossing conditions are the only constraints. The start uses M_0i[1,a_i], the end uses M_0j[0,a_j], and consecutive blocks use M_ij[a_i,a_j].

Choose for 1<=i<j<=r the cross matrix M_ij[a,b]=[b=0]. Thus each internal joining edge constrains the larger pair index's start bit to zero, regardless of the traversal direction. Choose M_01[a,b]=[b=0]; for i>1 choose M_0i[a,b]=[a=0]. The initial block must then be 1 with bit zero. If r>=2, the final block cannot also be 1, so its last edge gives no additional bit constraint. There are r-1 internal joins, each constraining the larger index. An ordering contributes an odd number of endpoint assignments precisely when every ascending-step maximum is distinct and no index remains unconstrained: otherwise a free bit gives even multiplicity. Starting at 1, any first descent repeats the immediately preceding already-constrained index; hence only the strictly increasing ordering succeeds. It fixes every start bit to zero and contributes one. If r=1 both singleton edges constrain its one bit to zero, again one assignment. Therefore the top mixed coefficient is 1, proving sharpness. QED.

## Certificate for A

The automorphism group of a tournament has odd order: an involution would transpose two vertices and reverse their mutual arc. If self-converse, the group including anti-automorphisms has twice that order and all its involutions are conjugate (Sylow); every anti-involution on even order swaps all vertices in pairs. Thus the centralizer of the fixed pair-swap sigma has orbits exactly the self-converse isomorphism classes in the marked bank. It is generated by individual pair swaps and adjacent pair permutations. Enumerate one choice per arc orbit (m² bits), compute H mod8 by subset DP, then traverse the centralizer action using those generators.

Independent JS exact replay covered all 66066 marked tournaments for m=1..4, including all 65536 at m=4. The class counts above were produced by explicit generator orbits. At m=4 the conditional internal-bit polynomial degree counts among the 4096 cross boards are 1024 degree1, 1536 degree2, 1536 degree3. This demonstrates concretely that another quadratic observer is insufficient even at eight vertices. No all-order class-weight bias is asserted.

Self-contained pseudocode for the census: fix pairs (0,1),(2,3),...; iterate unordered arcs (i,j) once per orbit { {i,j},{sigma(i),sigma(j)} }. Set i->j from its bit and sigma(j)->sigma(i) from the same bit. For H, initialize dp[{v},v]=1 and extend along outgoing arcs modulo8. For orbits, encode every transformed board after swapping the two labels of one pair or interchanging adjacent pairs; flood-fill, mark all seen, and count one class per root. Check all orbit members have the same H mod8. This gives respectively 2,16,512,65536 marked boards and 1,2,12,176 orbits.

## Three archive crosswalks

- S16's odd-order mod4 proof uses the one fixed vertex and parity of symmetric cycles; losing that vertex changes the observer to intersecting paired cycles. The first new bit can have degree growing with order rather than a fixed linear toggle.
- S209's affine chirality receiver was exact on independently reversed triangle SCCs. Here the analogous internal orientation register is provably of unbounded degree, even though every tournament remains self-converse.
- The earlier square/tetrahedral 3+1 symmetry and S208 two-cube seam show that paired marks can be lost in a collapsed scalar; here the 2x2 cross-pair matrix chooses the constrained endpoint with a literal one-direction rule.
- Hadamard's fixed-layer Smith and the peer S5879 mixed cut parity likewise distinguish the next marked bit from coarse parity; the present result is for true path counts, not only cut data.

No first-creator genealogy or unrestricted Chan-Pak claim follows.
