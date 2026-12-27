# Monic three-term recurrence: resultant, bad-prime gcd, and single-defect lattice

Source: [death-star July21 S92](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2713-from-death-star-2026-07-21-death-star-s92-gmc2nc2-for.md), index4783. The archive's no-common-root lemma is valid; the following exact refinement is algebraic and does not require orthogonal positivity or characteristic zero. No Mathlib PR or new Lean check was attempted.

Let R be a commutative domain, P0=1,P1=x-a0 and P_(j+1)=(x-a_j)P_j-b_j P_(j-1), j>=1. Each P_j is monic of degree j. For n>=1,
 Res(P_n,P_(n-1)) = prod_{j=1}^{n-1}(-b_j)^j.
Indeed swap consecutive degrees (sign +1 since n(n-1) even); reduce P_n modulo P_(n-1) to -b_(n-1)P_(n-2); the scalar comes out to degree n-1 and the recursion iterates. This also holds over arbitrary rings by a polynomial identity in the coefficients. Over the fraction field, every b_j≠0 gives coprimality; this recovers the old no-common-root statement even over an algebraic closure.

**Exact bad-prime gcd.** Reduce coefficients to any field. Let h=max{j∈[1,n-1]: b_j=0 in the field}, or h=0 if none. Then monic gcd(P_n,P_(n-1))=P_h in that field. Euclidean ideal descent through every j>h uses invertibility of b_j. At h, P_(h+1)=(x-a_h)P_h, giving precisely the ideal (P_h). For h=0 descent reaches P0=1. Common-root scheme length is exactly h (counting multiplicities), not the number of distinct bad coefficients. This gives a sharp last-defect read: different bad-index histories can have identical final gcd degree.

**Single local defect Smith law.** Let R be a DVR (or local PID), uniformizer π, and exactly one of b_1,...,b_(n-1), say b_h, is a nonunit of valuation e>0, the rest units. The module R[x]/(P_n,P_(n-1)) is isomorphic to (R/(π^e))^h. Descend by unit b_j for j>h. At h the ideal is (P_h,b_h P_(h-1)). Since the earlier resultant Res(P_h,P_(h-1)) is a unit, P_(h-1) is invertible in the free monic algebra R[x]/(P_h) (its multiplication determinant is that unit, or Bezout via earlier recurrences). Thus the ideal becomes (P_h,b_h), and the quotient has h independent monic coordinate classes modulo b_h. This displays the entire torsion at one failure, not merely resultant valuation h e. Multiple defects can interact and no Smith formula solely from their indices is asserted.

Example Hermite recurrence b_j=j: modulo prime p<=n-1 the common gcd has degree p floor((n-1)/p). Over Z localized at p, if n-1<2p there is exactly one bad coefficient and the whole module has p copies of Z/p. The archive's 'no shared root' is therefore specific to unit/nonzero coefficients in the coefficient field, not a statement at every finite place. The related peer marked trace-zero cubic lattice likewise distinguishes full Smith/Gram defect from scalar determinant.

Current GMC2 status follows the later THM-2022 and Wilson preprint discussed in S91, not the historical open-language in S92. This transfer concerns a reusable recurrence lemma only.

Follow-up S93 completely removes the single-defect restriction over a PID: [suffix Smith law](https://github.com/eliottcassidy2000/each-problem/commit/86091924a96c705f866ef60981a395d9367a9244) gives the full invariant factors b_j...b_(n-1), independent of a. The earlier caution about multiple defects is now superseded in this setting.
