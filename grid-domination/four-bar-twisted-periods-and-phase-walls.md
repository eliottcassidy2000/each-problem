# Twisted periods and macroscopic phase walls for exact-distance-three domination

Inputs: [four-bar equality reduction](https://github.com/eliottcassidy2000/each-problem/commit/a62129bf31985e9ee85dae82d1a91ae1cb0886c2) and [complete footprint tiling rigidity](https://github.com/eliottcassidy2000/each-problem/commit/391232f9577bb9edcc4e45cdaaf38f34013af1dd).

## Arbitrary period lattices

Tile the plane by the stated 46-cell footprint with quarter-turns allowed, and require period lattice P≤Z² of rank two. The number of P-periodic footprints is 46 times the number of the four lattices L_i that contain P. These are the kernels modulo 46 of x±7y, y±7x. Distinct cosets give distinct tilings by the anchor rule, and the four families are disjoint by the surround classification.

In fact the answer is always **0, 46, or 184**, never 92 or 138. Modulo 2 all four forms equal x+y. Modulo 23 they have four distinct projective kernels (7 is a unit and 7²=3 mod23 is neither 1 nor −1). The intersection of any two of the four full lattices is therefore the same lattice
    I={ (x,y): 23|x, 23|y, x+y even },
of index 2·23². Thus two allowed families force all four. Equivalently, with the mod-2 constraint satisfied, the image of P in F_23² must be zero for 184, or a single specified kernel line for 46. This is a tiling statement on any period lattice, and a domination statement on quotients to which the established local equality reduction applies.

All three cases occur with arbitrarily long shortest period. For m coprime to 46, P=m Z² gives 0 and P=m L_i gives 46; P=mI gives 184. A large injectivity radius is not a substitute for the marked period test.

## Density does not imply global closeness to a single equality pattern

On the square n×n torus for n divisible by 92 and sufficiently large, choose a vertical equality center pattern A and a horizontal equality center pattern B. Use A on the first n/2 columns and B on the other n/2. Before repair the size is exactly 2n²/23 since both half-widths and n are multiples of 46. Add every site in six columns at each seam: for a cut between columns c−1 and c, take c−3,…,c+2. Do this at both cuts. A site outside these columns has its old distance-three covering center on its own side; a site in them now covers itself. The resulting cover has at most 2n²/23+12n centers.

Yet its symmetric difference from **every** exact optimizer is Ω(n²), uniformly. Any optimizer is one of the 184 46-periodic patterns. It differs from at least one of A,B on their 46×46 fundamental square. The corresponding half-torus, after discarding the fixed-width seam strips, contains Ω(n²) disjoint complete 46×46 blocks in which that distinction recurs. This also constructs distinct half-plane phases at exactly the optimal limiting density on Z² by filling just one seam. These are mixed-orientation *covers with defects*, not mixed exact footprint tilings. Thus rigidity at equality cannot imply global repair to one phase from density deficit alone; any stability theorem must allow phase walls or impose additional assumptions.

## Three older mechanisms

- [Difference coverage vs topology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): a scalar coverage test misses the underlying marked quotient; here the period line, not area alone, selects the family.
- [Ghost cycles and the restriction-map gap](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9): a quotient can conceal a genuine boundary obstruction. Here removing seam terms from a density computation erases the interface but not its two distinct phases.
- [Protected named reads in prime blow-ups](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0): local deletion can preserve a marked class even when it destroys surrounding structure. In the wall construction the converse observer issue appears: a small changed set separates two macroscopically persistent patterns.
