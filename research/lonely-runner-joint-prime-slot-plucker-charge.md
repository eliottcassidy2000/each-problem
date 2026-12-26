# The simultaneous prime-slot charge is to Plücker height, not rank

This answers the joint 7/11 question after the [saturated torsion-pencil test](https://github.com/eliottcassidy2000/each-problem/commit/40a548cdaa9314c9f26a243d2bad861c5a0ef207), using the same lattice as the [short-relation cutoff](https://github.com/eliottcassidy2000/each-problem/commit/07d13dbb26f1381753612675b4b6f6a309370cbd). It is an exact algebraic constraint; the remaining question is what the physical ceiling adds.

Let Λ⊂Z^n be saturated of rank r, A an integral row basis, and P_I=det A_I its signed maximal minors. Define S_p={i:e_i∈Λ mod p}, the coordinates forced zero at p-torsion. Then at every nonzero maximal minor,
```
      ∏_p p^|S_p\I|  divides  |P_I|.
```
For a fixed p, use invertible row operations over Z_(p) so that the first |S_p| rows reduce to the corresponding coordinate unit rows. Restrict to I. Each omitted unit column creates a whole row divisible by p, hence the displayed valuation. Distinct primes then multiply in the *same* integer minor. If Λ is the saturation of a bank with a size-D independent row basis, Hadamard gives |P_I|≤r^(r/2)D^r: the unsaturated minors multiply those of a saturated basis by the common positive index. Thus any I whose joint charge exceeds the bound is impossible as a pivot set. At a single prime this specializes to |S_p|≤r.

There is an exact all-precision scalar read for one omitted slot:
```
g_i = gcd(P_I : i not in I) = gcd{x_i : x∈Λ^⊥∩Z^n}.
```
Use complementary maximal minors of a basis B of the saturated orthogonal lattice: its primitive wedge is the signed Hodge dual of the primitive wedge of Λ. The left gcd is thus the gcd of maximal minors of B containing row i. Change the kernel basis so row i has coordinates (g,0,…,0). The gcd of those minors is g times the gcd of minors of the remaining basis columns after dropping row i; those columns span a primitive sublattice of x_i=0, so their maximal minors have gcd one. If the projection is zero, both gcds are zero. Consequently an axis vanishes on K[p^a] exactly when p^a divides g_i. One runner may pay several prime exponents, but this costs integral height, not automatically new independent rows.

## Exact obstruction to a purely rank-based charge

Use the primitive row (11,−7) with positive integer null vector (7,11). At p=7 it supplies e_1 and at p=11 it supplies e_2: two distinct axes, one rational direction, and tiny coefficients. More generally, independent full-rank row spaces prescribed at finitely many different primes lift by entrywise CRT to a single integer matrix. Their ranks remain full at each prescribed prime, so saturation does not change the reductions there. Without a further global condition one cannot add the local rank tariffs across primes.

For a literal 13-speed short bank of exactly rank five, use that pair and four disjoint rows (3,−5), with three free coordinates. The positive solutions have pairs (7u,11u) and (5u_j,3u_j), plus the free speeds. Choose all eight parameters odd, distinct speeds, and outside the finite proper hyperplanes introduced by any extra relation in the coefficient cube. This is possible because odd positive integer tuples are Zariski dense, or by taking its eight parameters as distinct increasing odd powers of one sufficiently large odd base. The five given rows are then the full short rational span. They force different named slots at 7 and 11, but all speeds are odd and their actual M is 1/2. This is *not* a counterexample under the low physical ceiling; it isolates a missing ingredient beyond short rank and local slot incidence.

Archive comparisons: the [joint Kummer–Newton finite height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) motivates charging all primes against the same marked minor; the [prime-basis AP split](https://github.com/eliottcassidy2000/math/commit/e00d928e4bde1fbd4b54193bb8aca11ffc71069e) warns that prime-local coverage needs a quantitative transfer; and [complement-support cycle weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) suggest reading the complementary carrier, here omitted columns rather than totals. No Lonely Runner bound follows without a new estimate coupling the actual ceiling to the Plücker height.
