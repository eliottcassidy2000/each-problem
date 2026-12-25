# Degree57 paired square-shift lattices under a physical change cover

25 Dec 2026. Direct follow-up to [Littlewood's square-shift discriminant and canonical metabolizer](https://github.com/eliottcassidy2000/each-problem/commit/22a76f75be32c9555e872bd42dd13d64bf1a4532) and [conditional cover300](https://github.com/eliottcassidy2000/each-problem/commit/4d6c17a6be4f68cd582181e246e05b8ea6eca560). Assume TWO actual degree57 diameter-two Moore adjacencies A,B on the same 3250 labels. The new comparison uses their original named coordinates, not an unknown relabeling. No individual existence claim.

Let Λ be their common sum-zero vertex lattice. A,B satisfy A²+A=B²+B=56I on Λ. Their real orthogonal projections onto eigenvalue 7 are P=(A+8I)/15, Q=(B+8I)/15 with rank f=1729 and complementary rank g=1520.

**Theorem.** Write rank_Q(A−B)=2d. At p=7, the two square-shift discriminant groups (Z/49)^f share a naturally identified primitive subgroup (Z/49)^(f−d) with identical restricted linking form and identical canonical half on it. At p=2, their groups (Z/64)^g share such a subgroup (Z/64)^(g−d). In addition each common subgroup contains a common orthogonal direct summand with perfect restricted pairing of rank at least f−2d or g−2d respectively; its half-power subgroup is the common canonical metabolic half on that summand. For a physical change cover C of size c>0 one has d≤c−1.

## 1. Common rational kernel is simultaneously reducing

If x lies in ker(A−B) on Λ_Q, then Ax=Bx and A²x=B²x by the Moore quadratic. Thus B(Ax)=B²x=A²x=A(Ax). The kernel is invariant under both, and both restrictions coincide. Split it into common 7 and −8 eigenspaces. If their common 7-eigenspace has dimension f−d, the common −8-eigenspace has dimension g−d, since it is the orthogonal complement of the sum of the two 7 spaces, whose dimension is f+d. Hence the rank of A−B is exactly 2d (the constant vector lies in its kernel as well). This proves the even rank assertion and the common kernel dimensions, not merely a dimension lower bound from a low-rank perturbation.

## 2. Integral lift and linking forms without losing the names

At p=2 or7 the denominator15 is a unit, so both spectral decompositions split Λ_p=Λ⊗Z_p integrally. Let E_A and E_B be the respective eigenlattices for λ=7 at p7 or λ=−8 at p2. Let E=E_A∩E_B in the common named Λ_p. This is saturated in each (kernel of a linear map into a torsion-free module), of rank h=f−d or g−d. Consequently E/λ²E embeds *primitively as a free direct summand of modules* in both E_A/λ²E_A and E_B/λ²E_B. These latter groups are the relevant p components of Littlewood's Λ/A²Λ and Λ/B²Λ. For x,y∈E, the two linking values are identical:
    x^T A^(−2)y = λ^(−2) x^T y = x^T B^(−2)y mod Z_p.
This is the same named pairing, not an abstract comparison of Smith counts. The canonical half AΛ/A²Λ in the active p component is λ E_A/λ² E_A, so its intersection with the shared subgroup is λE/λ²E, and likewise on B. Saturation ensures this intersection identity even when the restriction of the bilinear form to E is degenerate. At p2 the ambient Λ lattice need not be unimodular; the proof uses the perfect *discriminant* pairing already constructed on the full vertex cokernel, not a fictitious unimodularity of Λ.

## 3. A large common nondegenerate summand

Scale the relevant p-primary linking pairing by p^a where a=2 or6, giving a perfect symmetric pairing valued in Z/p^a on the full active free module of rank m (f or g). Reduce mod p, yielding a nondegenerate symmetric bilinear form on F_p^m. Since the shared free primitive subgroup reduces injectively to a subspace W of dimension m−d, its radical has dimension ≤d: it lies in W^⊥, which has dimension d. Choose a linear complement to the radical in W; its restricted form is nondegenerate and it has dimension ≥m−2d. Lift a basis to E. Its Gram determinant is a unit, so their images span a perfect paired summand of each original discriminant group (solve for projection by the invertible Gram matrix); the summands' forms and coordinates are literally identical. Intersect with the canonical half to get multiplication by p^(a/2) on this summand. No choice of complementary summands or global isometry is claimed.

## 4. Physical cover bound

Order labels by C and the rest O. With D=A−B the O×O block vanishes. The O×C block has row sums zero because D1=0, so its rank b≤c−1. The C-indexed block rows contribute at most c to D's rank and the remaining rows rank b, hence rank D≤2c−1. It is even by §1, so d≤c−1. More precisely d≤floor((c+b)/2). This is a statement on the actual marked difference; it does not depend on recovering stars or on comparing quotient dimensions after relabeling.

For c300, d≤299: the primitive shared ranks are ≥1430 at p7 and ≥1221 at p2; the common perfect linking summands have ranks ≥1131 and ≥922. The common canonical half on each inherits the corresponding 7 or 8 exponent. This is a quantitative named discriminant bridge even before applying the separate cover rigidity theorem.

## Controls and crosswalk

The argument is independent of the unresolved 5-primary critical-group sector. The constant-line exclusion, signed edge-grid and cyclic-cyclotomic lattice ideas in [binary edge-grid form](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/weil-moore57-binary-form-odd-prime-rank-parity.md), [27/125 integral channels](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/fermat-27-125-cyclic-affine-moore-integral-channels.md) and [folded odd-cycle spectral lattice](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/hadamard-folded-odd-cycle-prime-divisibility-spectral-lattice.md) motivate retaining the actual paired common part. We use Littlewood's established discriminant form as a premise; no new degree57 graph is constructed, and this does not close the cover301 geometric barrier.