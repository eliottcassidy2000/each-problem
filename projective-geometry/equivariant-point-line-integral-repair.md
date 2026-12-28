# Projective point–line transport: sharp equivariant integral repair

Let q=p^e≥2 be a prime power, v=q²+q+1, and let B be the point-to-line incidence matrix of PG(2,q). The group G=PGL(3,q) acts on points and lines. Denote the all-ones matrix by J. The standard design equation is BᵀB=BBᵀ=qI+J.

## Theorems

1. The exact minimum absolute determinant of a nonsingular integral G-equivariant point-to-line map is (q+1)q^((v−1)/2), attained only by ±B. If no primes except p may divide its determinant, the optimum is instead q^((v−1)/2+2), attained by ±(B−J).
2. The joint two-chart map x↦(Bx,(J−B)x) is injective and its saturation defect has order q^((v−1)/2) and exponent exactly q. No finite stack of integral equivariant maps to copies of the unmarked line permutation module can improve its p-primary defect. In particular no such stack is integrally saturated.
3. The p-adic Smith valuations on the augmentation lattice have exact reflection symmetry v_i+v_(v−i)=e for i=1,...,v−1 (sorted). They lie in [0,e] and both endpoints occur. When q=p is prime, the joint Smith list has (v+1)/2 units and (v−1)/2 copies of p. The incidence-only list has the same factors except the last is p(p+1).
4. At q=2 (Fano), the optimal single index is 24, the optimal pure-dyadic single index is 32, and the best joint index is 8 with exponent 2. The distinction between a square map and a stacked map is essential.

## Proof of the square-map budgets

G has precisely two orbits on cross pairs (point,line): incident and nonincident. This follows by extending bases of the three-dimensional vector space. Therefore every equivariant integral map is M=cB+bJ, c,b integers. The constant line has multiplier c(q+1)+bv. On its rational augmentation complement the map is cB, whose squared singular values are c²q. Hence

|det M|=|c|^(v−1) q^((v−1)/2) |c(q+1)+bv|.

For nonsingularity c≠0 and the last factor is nonzero. At |c|=1 the smallest possible last factor is q+1 (the nearest representative of ±(q+1) modulo v), uniquely b=0. At |c|≥2 the multiplier |c|^(v−1)≥2^(v−1)>q+1. This proves the first minimum and uniqueness.

If only p-primary determinant is allowed, |c| must be a p-power. At |c|=1 the least p-power in either signed residue class of q+1 modulo v has magnitude q², because |c(q+1)+bv| smaller than q² can only be q+1, not a p-power. This is attained exactly by b=−c. At |c|≥p, |c|^(v−1)≥p^(v−1)>p^(2e)=q². This proves the second optimum.

## Stacked observer

Write L for the map with blocks B,J−B. At every prime ℓ≠p either B or J−B is invertible over Z_ℓ, since their determinants are the two quantities above with coprime non-p parts. Thus the saturation quotient has no ℓ-primary part there.

At p, the stacked observer is integrally row equivalent to (B;J), which is in turn equivalent over Z_p to (B;0): JB=(q+1)J and q+1 is a unit. Its full p-primary Smith data are exactly B's. In particular its index is q^((v−1)/2). All further equivariant blocks belong to the span of B,J, so even an arbitrary finite stack cannot improve these Smith factors. This is an obstruction in this specified line-permutation target, not all possible representations or marked targets.

For any input point vector x the two blocks supply Jx by addition; the formula qx=Bᵀ(Bx)−Jx is an explicit decoder with denominator q. To see it is sharp, work on the augmentation lattice over Z_p. The constant direction splits integrally because v is a p-unit. On augmentation the induced dot product is unimodular, and BᵀB=qI. Hence the two restrictions B and Bᵀ have identical Smith valuations (adjoints with invertible Gram matrices); also Bᵀ=qB⁻¹ there. Thus their sorted valuations satisfy v_i+v_(v−i)=e. Some valuation is zero: the difference of two distinct point basis vectors is in augmentation, and their difference of incidence columns has an entry ±1. Consequently some valuation equals e, making exponent q unavoidable. For e=1 there are exactly (v−1)/2 each of 0 and 1, plus the constant unit for the p-adic full map. At ℓ|q+1 the constant direction is the only obstruction, because v is a unit at those primes and the complementary map has inverse up to q. Combining prime factors gives the claimed full Smith list. In particular the Fano stacked Smith list is (1,1,1,1,2,2,2), while B has (1,1,1,1,2,2,6).

## Relation to the geometric representation question

The rational intertwiner makes point and line permutation characters equal; the integral lattice obstruction survives any number of equivariant unmarked line reads. One extra complementary chart removes exactly the non-p defect, but cannot repair the p defect. This is stronger than a scalar determinant calculation. It complements [Shannon's Petersen–Cayley equivariant tree obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f994d0a322355a94b2ac3aa9ae739943ffd153ed): an extra mark changes the stabilizer, while stacking unmarked incidence maps never changes its two-orbit algebra. No implication for the number of Fermat primes or for Moore-57 follows.

Three historical mechanisms:
- [S14 cyclotomic cusp atom](https://github.com/eliottcassidy2000/math/commit/fc26a1788392aaa9aba97266186cd457b1794d6d) separates a single bad atom from the bulk; here the constant direction produces the q+1 factor.
- [S114 difference-closure rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1988-from-kind-pasteur-2026-07-09-kps-s114-formalized-e3ck2.md) isolates an exact equality family; the determinant minimum here uniquely forces the incidence map.
- [S67 positive-definite reformulation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2645-from-death-star-2026-07-20-death-star-s67-gmc2-and-lrc.md) replaces cancellation by an exact Gram form; BᵀB=qI+J supplies this split, but the Smith reflection keeps integral information the Gram spectrum alone does not identify for e>1.

Next: allow a shared transitive mark and compute the smallest index needed for saturation under the resulting stabilizer H. The unmarked no-go does not decide that problem.
