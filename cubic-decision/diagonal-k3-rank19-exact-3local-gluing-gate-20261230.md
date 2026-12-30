# Rank-19 diagonal Petersen K3: exact 3-local extra-class gluing gate

2026-12-30. Extends [Euler's V4 invariant rank-18 norm obstruction](https://github.com/eliottcassidy2000/each-problem/commit/562d83ba97dc7429ff74417dcb23a290e4861b64). This is a conditional lattice test at geometric Picard rank 19, not a Picard-rank computation or a rational-point obstruction.

Retain the fully diagonal V4 sector, the actual cyclic action sigma cycling D0,D1,D2 with sum zero, and the norm condition that would force D0=(sigma−1)v after V4 averaging at 3. Let L=(Pic(Y_bar)^V4)⊗Z_(3), of rank 7 if rho=19. The known lattice includes
    U0=<2>⊕<-8>³,    A=A2(-2)=Z_(3)D0+Z_(3)D1,
orthogonal, with D_i²=−4 and D0·D1=2. The lattice U0 is unimodular at 3 and stable under sigma (H and three exceptional orbit sums). Thus L=U0⊕L' at 3. The rank-three lattice L' contains A primitively: the determinant of A has 3-valuation one, so any saturation index at 3 would have square dividing 3 times a unit, impossible.

Let M=A^⊥∩L' be rank one, generated over Z_(3) by h, with h²=d≠0 (negative in the real form since the positive H direction has already split off). It is primitive. Both A and M are sigma-stable. The overlattice quotient
    G=L'/(A⊕M)
embeds into BOTH A*/A and M*/M. Indeed any element whose A-projection lies in A can subtract it and lies in M by definition; the symmetric argument uses primitivity of A. Since A*/A has order 3 at this prime, the index is exactly 1 or 3.

There is an exact dichotomy for the lattice equation:
    D0 belongs to (sigma−1)L   iff   [L':A⊕M]=3.

If the index is 1, projection to A reduces to the known nontrivial 3-cokernel. Conversely, if the index is 3, the gluing subgroup pairs the nonzero class of A*/A with a nonzero class of order 3 in M*/M. The order-three rotation on A acts trivially on its cyclic discriminant group (its action on this order-three group has order dividing both 3 and 2). On rank-one M, sigma acts by +1 or −1. A sign −1 would invert the nonzero M discriminant class, breaking the invariant gluing subgroup. Hence sigma acts by +1 on M in the index-three case. Over Q the solution in A⊗Q of (sigma−1)w=D0 is w=−(2D0+D1)/3 with w²=−4/3. Its nonzero discriminant class occurs in the gluing, so there is v∈L' whose A projection equals w and whose M projection is fixed. Then (sigma−1)v=D0.

**Numerical necessary test for nontrivial gluing.** If the index is 3, the M-component of a lift of w is a unit multiple of h/3 modulo M. Bilinear integrality implies 3|d. Integral square requires
    −4/3 + u²d/9 ∈ Z_(3),  u a 3-adic unit.
Therefore v3(d)=1 and d/3≡1 mod3 (units square on the order-three residue field). In particular rank19 with d a 3-adic unit, divisible by 9, or valuation one with nonsquare unit part cannot cancel the norm obstruction. The norm condition is invariant under changing h by a Z_(3)-unit.

The congruence alone does not assert that the integral Picard lattice actually contains the index-three glue. It is the exact additional-class test to compute in rank19: an index-three gluing of the root lattice A to the new negative line M, not merely the occurrence of another Picard class. When the glue exists this particular localized divisor obstruction disappears; the original cyclic norm expression may still fail for other reasons. Rank20 has a two-dimensional additional sector, with potentially nontrivial cyclic action; the rank-one argument must not be extrapolated there.
