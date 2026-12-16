# The 42-piece Mondrian lattice has two hidden prime folds

Extend the [real seam-projector identity](https://github.com/eliottcassidy2000/math/blob/c6267194db41c706ec04cd440f95155a32a0f9e9/research/littlewood-mondrian-seam-projectors-and-tree-response.md) to the integral tangent lattice. Let J=[diag(h)B_x | diag(w)B_y] be the integer area Jacobian of the [published 42 rectangles](https://github.com/skyho0526/perfect-mondrian-partition/blob/17e4caa35884f07043b6e4f767c47334f754e091/PerfectMondrian/Final.lean), with exterior coordinates fixed. Its columns sum to zero. Ordered as in the Lean table, delete the last area row and call the square matrix J₀. Then the index of the infinitesimal integer seam moves in the integer zero-total area lattice is
```
|det J₀| = 2^382 · 3^67 · 5^84 · 7^63 · 11^83 · 428251 · 807187.
```
Every width and height factors over {2,3,5,7,11}. Nevertheless reduction loses exactly one direction at each of the two additional primes. The obstacle is in gluing the responses, not a denominator of any individual rectangle. Modulo 2 the rank is just 3; the largest dyadic Smith exponent is 23.

**Tree check.** For any crossing-free integer layout let τ_x and τ_y be the spanning-tree sums of the two collapsed boundary seam graphs with respective edge weights h_i² and w_i². Then n(det J₀)²=τ_xτ_y. Indeed B_xᵀB_y=0 implies that JᵀJ is block diagonal, with those two reduced weighted Laplacians. The n maximal row minors have the same absolute determinant because the row sum is zero. Cauchy–Binet gives the formula. Both determinant and weighted-tree paths returned the same exact index in the example.

## The first nonlinear residue at the two new primes

Let p be 428251 or 807187, take the right and left kernel vectors v,z of J₀ modulo p with last entries 1, lifted to representatives 0 through p−1, and project area changes onto z. An integer move of seams equal to p t v modulo p² preserves the areas modulo p². Write the move as p t v+p²q. The first possibly nonzero normal residue, after division by p², is
```
zᵀ(delta areas)/p² = a t + b t² mod p,
a = zᵀ J₀v/p,   b = sum_i z_i (B_x v_x)_i (B_y v_y)_i.
```
The term zᵀJ₀q vanishes mod p. This formula follows directly by expanding the area of each rectangle; it applies to the named local register and does not assume a global solution to the proposed area targets.

For p=428251 the coefficients (a,b) are (188013,377639). For p=807187 they are (500151,549376). In particular b is a unit at both places: completing the square shows that precisely (p+1)/2 of the p normal residues occur on this specified next-digit family. The lost linear direction comes back as a quadratic **square-or-not** condition, rather than as a free digit. This is a local statement about congruence classes of integer seam coordinates for the fixed area polynomial, not a P=NP result.

## Reproduction recipe

Extract the 42 tuples from the pinned Lean definition. Build each axis by iterating rectangles in table order, inserting its lower boundary then its upper boundary into a map keyed by coordinate. Iterate keys in insertion order, discard exterior keys, merge incident intervals at the same coordinate when they touch, in increasing order, and keep each resulting internal segment. A row of B_x (or B_y) has +1 for its upper and −1 for its lower seam, only when that seam contains the full side. Keep the 21 x columns first and the 20 y columns second. Bareiss elimination gives the determinant and the weighted-tree check. Modular row reduction of J₀ and J₀ᵀ gives one free coordinate, the last one, at both large primes. The normal vectors begin as follows (the deleted area row is given coefficient zero):
```
428251: 5245, 386945, 216738, 178722, 29779, 145653, 75563, 15140, 36960, 322013, 160292, 138472, 170520, 378249, 4912, 250215, 353468, 175062, 231330, 370, 164629, 140976, 186417, 283039, 315945, 86658, 133823, 165811, 162607, 149681, 140997, 255438, 348245, 147810, 27622, 407763, 195920, 212233, 175431, 391450, 1; deleted row 0
807187: 568771, 695426, 687969, 683005, 798360, 585035, 265179, 28730, 790821, 332573, 547478, 592574, 754050, 447867, 629345, 292436, 283772, 762669, 598681, 620726, 517072, 257254, 380623, 477703, 133243, 23385, 26163, 341436, 240252, 397982, 294433, 53998, 522210, 710955, 672440, 43946, 532262, 601799, 576207, 781596, 1; deleted row 0
```
Trial division certifies the two stated primes. The values use the integer chart, not geometry normalized to side one.
