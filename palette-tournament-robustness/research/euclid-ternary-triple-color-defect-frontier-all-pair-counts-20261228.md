# Ternary triple color-defect frontier, all paired triple counts
Corpus pass 85, chunk 56 lines 20151–20607. The corpus had exact enumeration at (7,4,4). We prove the entire residue-one count family.

There are 2m+1 labeled cyclic triples, τ rotates each, ρ fixes one pointwise and interchanges m pairs with matched cyclic coordinates. Three named colors have counts N_i=3a_i+1, a_i≥0, sum a_i=2m. D₃ and D₂ count directed mismatches under τ and ρ respectively.

**Theorem:** if all a_i even, the unique Pareto minimum is (3,0), with 6m!/∏(a_i/2)! realizations. Otherwise exactly two a_i odd; define F=m!/∏floor(a_i/2)!. The frontier consists of (3,4),(4,2),(6,0), with multiplicities 24F,12F,18F. For positive weights α,β minimize min(3α+4β,4α+2β,6α); switches α/β=1,2. At (7,4,4) gives 48,24,36 exactly.

Proof. A triangle's D₃ is 0,2,3 for mono-, bi-, rainbow words. On each exchanged pair D₂ is twice the mismatched coordinate count, minimized by aligning equal colors, hence even. Residues (1,1,1) require D₃≥3: one bicolor alone has residues (2,1,0), and no mixed triple has all zero residues. For D₃=3 exactly one rainbow. If all a_i even put it in fixed triple and match monochromatics on each exchanged pair; this is necessary for D₂=0. Its 6 permutations and paired color multinomial give the stated count.

Now let A,B be the labels with odd a_i and C the even one. Total counts A,B even, C odd.
- (3,4): rainbow in fixed triple forces two odd monochromatic budgets, costing at least6. Rainbow in exchanged pair mismatches its monochromatic partner at two sites, cost4. To avoid any additional cost, partner and fixed triple must use the two odd-budget labels in either order. Choose pair m, rainbow side 2, partner color2, rainbow permutation6, remaining equal-color pairs in (m−1)!/∏floor(a_i/2)! ways. Product 24F.
- (4,2): exactly two bicolor triples; combined residues force multiplicities (4,1,1), so same majority color with distinct minorities. To cost2 they must be in same exchanged pair. If in distinct exchanged pairs each costs≥2; if one fixed, other must have a monochromatic majority partner for cost2, leaving both odd parities unchanged after removing two copies of the majority color from the monochromatic budget, impossible. In one pair align minority positions, mismatch1. Majority must be one of A,B so fixed monochromatic can absorb the other odd count. Count 2 majority choices, m pairs, 2 orders, 3 shared minority positions and remaining pair multinomial =12F.
- (6,0): paired words identical, so a paired bicolor costs4 or rainbow6. Fixed rainbow is parity-impossible. Costs under6 cannot attain all residues1: mono fixed and bicolor pair has (1,2,0), bicolor fixed alone has (2,1,0), and no combination costs5. At6 the only possibility is fixed bicolor plus paired bicolor (rainbow pair with mono fixed leaves all residues2). Fixed has two A and one C or two B and one C. Remaining residues mod6 force identical pair words with one of the first double color and two of the other odd color. Count 2 choices, 3 fixed permutations, m pairs,3 pair permutations and remaining pair multinomial =18F.
All cases exhaust Pareto minima because D₂ even, D₂=0 forces D₃≥6, D₂=2 forces D₃≥4, and D₂≥4 cannot beat (3,4). Proof complete for every m.

Replay: build literal 27 words; group 729 pairs by combined histogram and both defects; initialize with fixed triple and convolve m times retaining D₃≤6,D₂≤4. Exhaustively compare all 525 count profiles through m8, all minima and multiplicities agree; final table 9,770 states. At m2, F=2. No finite cutoff used in proof.

Archive lenses:
- [Marked Petersen rotor transfer](https://github.com/eliottcassidy2000/each-problem/commit/5208ba7bb3d68300306ab5da9ba86be3156e7dfc), actual named pair relation and triality.
- [Binary dihedral seam](https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5), fixed vs exchanged orbits.
- [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b), a numerical address quotient needs its actual carrier.
- [Lucas versus Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), independent cyclic residues.
The team's [base42 CRT channel theorem](https://github.com/eliottcassidy2000/each-problem/commit/b53d1f45e186e4e255b2ee72c169bd735f2acd48) also obtains a physical resource frontier from named channels; not a causal identification. This is an all-size coloring theorem, not a Moore, Fermat, or Collatz proof.
