# Paley(27): semilinear Sylow lift of the odd-cycle packing polynomial to modulus 1053

Extend [Littlewood's mod351 translation voltage proof](https://github.com/eliottcassidy2000/each-problem/commit/39c05d8dc9e403c98f56c84db5c96751c689182b) by the genuine Frobenius action. Let I(x) count vertex-disjoint odd directed cycle collections by number of cycles. On F27=F3[u]/(u³−u−1), the 81-element group P=V⋊⟨F⟩ of translations V and Frobenius F:x↦x³ preserves square-step orientation. We prove

**I(x) mod 81 = (1, 63, 63, 30, 18, 72, 3, 36, 9, 55)** and hence **I(x) mod 1053 = (1, 792, 387, 273, 585, 234, 975, 117, 819, 1027)**, ascending coefficient order.

## Fixed subgroup accounting
There are 13 translation lines, 13 translation planes, and V. F−I has kernel the fixed line F3 and image the trace-zero plane (since rank2); F has a single unipotent Jordan block of size three. An affine element (a,F) has order3 iff Tr(a)=0. There are nine nontranslation order-three subgroups, all conjugate by translations to ⟨F⟩. An elementary abelian mixed plane containing such a subgroup can only add translations fixed by F, so the unique such plane is its span with translation by 1. Three nontranslation order-three subgroups lie in each, hence three mixed planes, all conjugate.

For each packing, let K be its stabilizer in P. Its indicator of nontriviality is exactly

(number of translation lines in K) −3(number of translation planes in K) +27·1[V≤K] + (number of nontranslation lines in K) −3(number of mixed planes in K).

Indeed if K∩V has rank r≥1, the translation part is 1 for all r=1,2,3. If K has a nontranslation order-three element and K∩V nonzero, this intersection is F-invariant and therefore contains the fixed line; its nontranslation lines fall into disjoint triples given by their unique mixed plane, cancelling. If K∩V=0, K embeds into C3, so in the nontrivial case there is exactly one nontranslation line and no mixed plane. If K is trivial all terms vanish. Thus modulo 81 the fixed-packing polynomial is
13F_1−39F_2+27F_3+9A−9B,
where F_i are the peer's translation rank-i fixed polynomials, A is the Frobenius fixed polynomial, B is the fixed polynomial of ⟨F,t_1⟩. Packings with trivial stabilizer contribute multiples of 81 by orbit-stabilizer. The previous mod13 multiplier law remains valid, so CRT gives modulus 1053.

## Nonfree orbit calculation
A disjoint directed cycle packing is uniquely a partial permutation of the vertices with all cycles odd of length≥3, each arrow an arc. Its invariance under a subgroup means its domain is a union of whole orbits and its permutation is equivariant. Each vertex-orbit is mapped bijectively to another of equal size. For each ordered orbit pair, enumerate all possible images of a representative; extend equivariantly using the subgroup generators and reject if inconsistent, nonbijective or not an arc. This retains the exact physical edge relation even if the vertex action is not free.

An orbit-level simple cyclic order lifts by choosing one of those maps on each of its steps. Compose around the cycle on the root orbit. Every cycle of that permutation of the root orbit of length ℓ produces a physical cycle of length ℓ times the number of orbit sites; admit only odd lengths≥3, and record x to the number of resulting cycles. For each support sum those weights over cyclic orders starting at its least orbit. Finally choose the least available orbit in a subset; either omit it or use one support containing it and multiply by the residual packing polynomial. This exact-cover recursion counts each invariant packing once.

Frobenius orbits have sizes 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3; the mixed plane's sizes are 3, 3, 3, 9, 9. The exact fixed-polynomial coefficients are:
A = (1, 89493, 242148, 237618, 201966, 145362, 52392, 28152, 5967, 1849)
B = (1, 3, 3, 9, 24, 24, 24, 48, 48, 16)
F_1=(1,1999899,1313856,2031213,1016514,833292,215625,180423,17910,10801), F_2=(1,0,0,228,0,0,48,0,0,91), F_3=(1,0,0,0,0,0,0,0,0,13), from the cited independent translation replay. The combination recovers all ten prior coefficients modulo 27 and mod13, while giving new residues modulo 81.

Reproduction uses base-three encoding a+3b+9c, reduce u³=u+1, mark all 26 nonzero squares. Use generators x↦x³ and x↦x+1 respectively; singleton-orbit maps may only go to singleton orbits, and 9-orbit maps only to 9-orbits. All integer arithmetic is exact; a support polynomial indexed by 11 or fewer vertex orbits suffices. The semilinear lift distinguishes fixed-point orbits from free translation fibers and does not imply any analogous modulus for arbitrary tournaments.

Three links: [order-three Paley voltage](https://github.com/eliottcassidy2000/each-problem/commit/1834e9bcb8775cb5d7f19183be88dad61efb8e0a), [Knuth packing](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077), [norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). Complementary to [factorial Sylow path divisibility](https://github.com/eliottcassidy2000/each-problem/commit/bee1c75b3241831038c718b611562b2d7a37fb6e): here the witness is a partial permutation, not a free marked Hamilton path, so the exact stabilizer accounting is essential.
