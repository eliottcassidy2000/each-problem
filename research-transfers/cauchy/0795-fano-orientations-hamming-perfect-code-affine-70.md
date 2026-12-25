# Transfer 795 — the Fano orientation register is a perfect-code coset

Source opus:2026-03-16:S90ck, [archive](https://github.com/eliottcassidy2000/math/commit/14af22863de1bee480bf36dc011b1c5238adae25), whose printed census stops at a NameError. It links 7,21,42,70,168, and Pascal row 8. The following gives two literal finite-geometric realizations and an equivariant orientation register; no claim about forbidden Hamilton values follows.

## 70 splits as 14 planes and 56 tetrahedra

On V=F_2^d, mark each four-set T by its xor s=sum T. The s=0 sets are exactly affine 2-planes: after translation one is {0,a,b,a+b}. Each has translation stabilizer of order four. Otherwise the stabilizer is trivial, since invariance by a nonzero translation pairs the four points into two pairs of the same difference, forcing xor zero. Further T and T+s are disjoint for s≠0: a pair differing by s would force the other two distinct points to have zero sum.

For d>=3 and fixed s≠0, project onto V/<s>. The projected T has four distinct points (same coset would be a pair differing by s), with xor zero, hence an affine plane there. Of its 16 transversals, exactly eight have xor s (choose arbitrary section and flip the parity of the four lift bits as needed). Therefore the s=0 count is 2^(d-2) GaussianBinom(d,2)_2, and for each nonzero s the count is 2^d GaussianBinom(d-1,2)_2. Here GaussianBinom counts linear two-subspaces by ordered independent pair count divided by 6. At d=3 this is 14 and 8: the 70 four-subsets split into 14 affine planes and 56 tetrahedra with seven xor marks, eight per mark. Every tetrahedron's complement is exactly T+s. Its six pair differences are all distinct, namely all seven nonzero vectors except s; a repeated pair difference would force xor zero. Thus the Fano structure marks the complement pairing, not just the scalar Pascal coefficient. The 35 complement pairs have seven plane pairs and 28 tetrahedron pairs. No individual four-subset equals its own complement.

Exact enumeration of all 37,851 four-subsets in d=2..5 gave zero/nonzero per-mark counts (1,0),(14,8),(140,112),(1240,1120), and verified each translation stabilizer and disjointness T∩(T+s)=empty for nonzero s.

## Seven Fano line orientations: a perfect Hamming code

Label nonzero vectors by integers 1..7 with xor addition, and the line order
  123,145,167,246,257,347,356.
Orient each line cyclically, choosing forward increasing-listed cyclic orientation for bit zero and its reverse for bit one. Since every pair is on one line, the seven bits give exactly 128 labeled tournaments with all Fano lines cyclic. GL(3,2) acts by signed coordinate permutations: move each line and toggle its bit if the permutation of its ordered vertices is odd. Thus it acts isometrically on the seven-cube. Enumerate its 168 matrices by ordered independent basis columns a,b,c and compute the images of each mask.

The orbit of mask 8 consists of C={8,22,37,59,67,93,110,112}. It is an affine simplex code: C xor 8 is the 3-dimensional binary subspace {0,30,45,51,75,85,102,120}; its seven nonzero words have weight four. The converse orbit is C xor 127, disjoint from C, since the all-one word is not in the difference code. Their union is an affine coset of the span of that simplex subspace and 127, dimension four, minimum nonzero weight three (complements of weight-four words have weight three). Therefore distinct centers have disjoint Hamming balls of radius one; 16*(1+7)=128, so these balls partition the entire orientation cube. This is exactly a perfect binary (7,16,3) Hamming-code coset.

The full GL orbit census has representatives 0,1,8,15 with sizes 56,56,8,8 and stabilizer orders 3,3,21,21. Converse swaps 0↔1 and 8↔15 orbitwise. Consequently each orientation lies within at most one line reversal of its unique center, and the two center orbits distinguish two converse phases. In particular the archival 56 isn't just a Pascal coefficient: it is the size of one line-error orbit under the actual Fano collineation group. This counts orbits under the specified GL action, not all isomorphism classes of tournaments after forgetting Fano markings.

Replay: loop a,b,c∈1..7 with b≠a,c∉{a,b,a xor b}, transform the listed triples by linear map x↦xor of its selected columns, sort each image triple and compute the permutation parity. Apply this signed permutation to each of 128 masks. Orbits and complement pairing as above, all 21,504 action checks. The distance lists from C fall into four banks: eight each with (0,4^7) and (3^7,7), 56 each with (1,3^4,5^3) and (2^3,4^4,6).

## Connections
- [Archived forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md): the marked lines are stricter than merely retaining triangle counts.
- [One-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md): nearest correction is an actual named local change, not a score bound.
- [Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): a signed affine action matters more than a scalar orbit size.
- [Peer's Fano CW realizations](https://github.com/eliottcassidy2000/each-problem/commit/bd59c23b6176e30a09bcd47af6d25dffca6db9b6) show that 7,21,42 alone do not fix topology; the orientation code retains literal line incidence instead.

No unrestricted Hamilton count or Pollock conjecture is proved.
