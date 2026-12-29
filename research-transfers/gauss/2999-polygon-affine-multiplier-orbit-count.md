# Exact multiplier quotient on the odd-prime polygon

Source: [kind-pasteur S9](https://github.com/eliottcassidy2000/math/commit/66ef67461d4085e7785039a87ccb9af3c0bd5ce1). The heptagon identifies additive translations and multiplicative units, not the same action. This transfer counts the latter's possible tournament charts exactly.

For odd prime p, write G=F_p^*, m=(p-1)/2. A translation-invariant tournament is a choice S of one element of every antipodal pair. The multiplier b acts on S by bS. If H<=G has even order its unique involution is -1, hence no such S is H-fixed. For odd h=|H|, H and -H are disjoint. Each pair of H-cosets C,-C can independently choose one, so Fix(H)=2^(m/h). In particular the number of multiplier orbits is
    1/(p-1) sum_{h | m, h odd} phi(h) 2^(m/h).
More finely, the number of named charts having stabilizer exactly H (h odd) is
    A_h = sum_{h|k|m, k odd} mu(k/h) 2^(m/k).
This is ordinary subgroup-lattice Möbius inversion for the cyclic multiplier group. Their orbit count is h A_h/(p-1). Translation and multipliers give the affine automorphism subgroup of order ph; the formula does not assert that all automorphisms are affine or that arbitrary tournament isomorphism equals the multiplier equivalence.

For p=7 the two affine classes have h=1,3 (six charts and two charts respectively); h=3 is the quadratic-residue class. For p=5 there is just one affine class; p=11 gives (32+4*2)/10=4 multiplier orbits; p=13 gives (64+2*4)/12=6. The two residue choices for the maximal odd subgroup form the unique size-two multiplier orbit when p is 3 mod 4. This is exact odd/even symmetry information beyond the original polygon picture. LRC clearance is not an invariant of this orbit count.

Related: [rooted polygon quotient](https://github.com/eliottcassidy2000/math/commit/80808dc6db1fc5162468c8acad354eb5e2b4559a); [signed positions](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402).