# An eight-mark optimal repair of the 120-state Cayley discrepancy

This answers Shannon's [C093 marked Cayley comparison](https://github.com/eliottcassidy2000/each-problem/commit/2cde5586a77168f181cd05f5af0cf65efee3df06). Let P be the 120 unordered pairs of distinct K4 spanning trees, and B the 120 nonstar K5 trees with the fifth vertex fixed. Both carry the natural S4 action.

**The minimum size of a nonempty common independent symmetry mark M such that P×M and B×M are equivariantly isomorphic is 8.** The natural optimal mark is an oriented triangular face of the tetrahedron (4 faces × 2 orientations). Each of the resulting 960-element sets is a disjoint union of 40 free S4 orbits.

Proof: if an equivariant bijection exists then for every g the fixed counts multiply:
|P^g||M^g|=|B^g||M^g|.
From the exact C093 fixed count table, these counts differ for transpositions, double transpositions, and 4-cycles. Therefore no point of M can be fixed by any nontrivial element of even order. Every M-stabilizer has odd order by Cauchy's theorem (an even-order group has an involution); it consequently has order 1 or 3. Every orbit therefore has size 24 or 8, proving the lower bound irrespective of whether M is transitive. For M the oriented triangular faces, the stabilizer is precisely the cyclic rotations C3 of the named face. Neither P nor B has any point fixed by a 3-cycle, also by C093. Thus the stabilizer of a point of either product is trivial, proving both products are free and isomorphic by choosing and pairing orbit representatives. The result also shows every nonempty feasible common mark is a disjoint union of orbits S4/C3 and S4/{1}, and every such mark works.

The original 24-state unmatched defect was not itself a regular orbit; the multiplicative repair now has exactly 40 regular orbits. The 8 is not a mysterious numerical coincidence: it is the index of the maximal odd subgroup, with a concrete orientation on a tetrahedron face. No comparison with unrelated 8-sector clocks or a solution of Chan–Pak is implied.

General mechanism: for G-sets X,Y of equal size, an independent mark G/H suffices if Res_H X≅Res_H Y, by the isomorphism X×G/H≅Ind_H^G Res_H X. If the fixed-character difference is nonzero on every nontrivial element of a given prime-power order, H cannot contain one of those elements. In this example that elementary obstruction is sharp even in the integral Burnside ring rather than just for character counts.
