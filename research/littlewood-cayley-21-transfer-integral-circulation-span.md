# Physical Cayley transfer fields generate their entire invariant integral circulation lattice

Transfer 317/5413, actual index 53, [KPS S25cc archived message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-047-from-kind-pasteur-2026-03-06-kind-pasteur-2026-03-06-s25cc.md). The evidence reasserts the position-uniform NONHAM vanishing conjecture already disproved in [pass 314](https://github.com/eliottcassidy2000/each-problem/commit/c87462b0a5e2c258a2e27172f9ffcdb36115a9b5) and [pass 316](https://github.com/eliottcassidy2000/each-problem/commit/8abd69e7dde67786dbdf5804742fb27dd21c9080). Instead of duplicating that counterexample, settle the stronger physical span question for the same smallest nonabelian odd group.

## Exact integral span, even for neighboring skew-set changes

Use C7⋊C3, multiplication and labels as in pass314. The ten named inverse-pairs (in coordinate order) are
1/6, 2/5, 3/4, 7/14, 8/17, 9/20, 10/16, 11/19, 12/15, 13/18.
For any skew connection set S the signed transfer row is constant on inverse-pairs and its ten values sum to zero. Thus the formal invariant integer circulation lattice is L={x∈Z^10: sum x=0}, identified with Z^9 by forgetting the last coordinate.

Start with the physical founder S_0={1,5,3,7,8,20,10,19,15,18}. Its field in this lattice is
v_0=(79401920, -33644379, -51413814, 86880209, -55554901, 49706147, -67836662, 85851992, -65087673, -28302839).
Replace the inner step 1 by its inverse 6, obtaining S_z={6,5,3,7,8,20,10,19,15,18}. Its transfer is scalar: H=123341961886353, M=(H/21)I, so the field is the zero vector. This gives a nonabelian Cayley scalar example, in contrast to the founder. Independently replace the *outer* step 7 by inverse 14, retaining all other S_0 marks:
S_1={1,5,3,14,8,20,10,19,15,18}, H=123522430238361,
v_1=(-17625831, 45478409, -77432074, 37981382, 21394131, 23835838, 6402396, 80151016, -43827390, -76357877).
Both moves are single skew-set flips, not a flip of just one arc of the physical graph (each changes the whole left-translation edge orbit).

Every group automorphism is phi_(A,B)(i,j)=(Ai+B c_j mod7,j), A∈F7^×, B∈F7, c=(0,1,3). Indeed x generator of the unique Sylow7-subgroup maps to x^A, y maps to x^B y^c, and yxy^−1=x² requires c=1 mod3; all these choices obey the relations. The 42 automorphisms permute the ten inverse-pair coordinates. Relabeling is a legitimate physical Cayley board. Consequently the orbit rows of v_0 and v_1 are all physical fields.

Here are independent exact lattice indices from Euclidean row elimination after deleting coordinate 10:
- v_0 orbit: 42 distinct rows, HNF pivot magnitudes 1, 1, 85432276122324949635643, 1, 1, 1, 1, 1, 1, index 85432276122324949635643.
- v_1 orbit: 42 more distinct rows, pivots 1, 1, 561882411250451763443624, 1, 1, 1, 1, 1, 1, index 561882411250451763443624.
- Combined 84 rows: pivots 1, 1, 1, 1, 1, 1, 1, 1, 1, index 1.

The two individual indices are coprime. As both sublattices have full rank, their sum must be the whole L; the direct combined elimination confirms this. Moreover the two families of physical single skew-set flip *differences* have vectors −v_0 (S_0→S_z) and v_1−v_0 (S_0→S_1). Their group-automorphic relabelings generate exactly the same lattice as the two original orbits. Thus the formal invariant circulation lattice is generated integrally by physical neighboring moves, using only these two classes of move and their relabelings. Individual fields do NOT exhaust the lattice; this is integer span, allowing negative coefficients.

One orbit alone already has full rational rank and Smith factors eight units and a single nonunit 85432276122324949635643; independent Hermite diagonal confirms the index. The orbit of v_1−v_0 by itself has index 1034962907427594219400519. The two-step *generation* theorem is stronger than a rational rank observation.

## Why the full-rank result is natural

The automorphism action separates three inside pairs and seven outside pairs. The inside action factors through cyclic order3 and its augmentation space is irreducible over Q of dimension2. The outer action is the affine 2-transitive group on seven letters, whose augmentation representation is irreducible over Q of dimension6 (the rank-two endomorphism algebra follows directly from its two orbitals). The sum-zero lattice tensor Q has their direct sum and one trivial line, dimensions 2+6+1=9. The founder has nonconstant values on both groups, and its inside sum is −5656273≠0. Each irreducible component is therefore present, and one automorphism orbit spans over Q. The exact lattice indices rather than representation theory certify generation over Z.

## Replay

For each of S_z and S_1 compute the full row via two exact root-endpoint subset DPs on 20 exterior sites, as in pass314. Every subtotal and final absolute summation checked inside exact integer range 2^53 (largest 123522430238361). For both sets all inverse-pair entries agree and the signed off-diagonal sum is zero. At S_z all ten vanish.

For a 42×9 or 84×9 integer matrix use elimination:
for column k=0..8, swap a nonzero row into row k. While any row i>k has nonzero column k, replace row k by row k−floor_trunc(A[k,k]/A[i,k])row i and swap rows k,i. This is a unimodular Euclidean algorithm using arbitrary precision integers; normalize pivot positive. At end rows below nine are zero. The absolute product of nine diagonal pivots is index. The separate Smith computation also uses unimodular columns, requiring each diagonal divide the remaining submatrix (adding offending rows before Euclidean reduction). The first index factors as 7·61·79·24481·808039·128028169. These numbers are not conjectural spectral approximations.

Three archive lenses: [flip orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a), [Paley voltage orbits](https://github.com/eliottcassidy2000/math/commit/1834e9bcb8775cb5d7f19183be88dad61efb8e0a). The peer's [factorial Smith observer](https://github.com/eliottcassidy2000/each-problem/commit/c2a1a9969a025987dd15a16f0617684dd1e3dd7a) gave formal profile tariffs; this answer uses actual tournaments and obtains a full integral field lattice, although it cannot recover arbitrary individual fields or bound their heights.
