# Math archive transfer 5146–5148: the integral feedback Smith ladder

Three source-pinned entries, in manifest order:

- **5146 / S127**, [norm collapse and the cubic coefficient 305](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session127_gsma_norm_collapse_20261031/README.md). The sparse inverse unit β⁻¹⁶=56β−103 explains the large continued-fraction coefficient. The sparse plane is not a subring; the quartic and quintic searches are finite.
- **5147 / S128**, [triadic Pisot feedback](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session128_triadic_pisot_feedback_20261031/README.md). A rational Möbius gain can define an integral closed-loop operator even outside the Neumann-series radius. The source distinguishes the image index b^k from the order index b^{k(k−1)}.
- **5148 / S129**, [PRIMEGAME and tournament partitions](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session129_primegame_tournament_partition_20261031/README.md). The order-five marked-path deletion profiles classify ten merged nodes, whereas an order-six mixed node can have an axis profile. Prime-register parity alone does not specify a successor; the arithmetic labels are declared encodings.

## Extension: every invariant factor, not merely the index

Let β be an algebraic integer of degree k, A=Z[β], and let a,b be coprime integers with b>0 and u=b−aβ a unit of A. Put λ=bβ/u. Then

    A/Z[λ] ≅ ⊕_(j=1)^(k−1) Z/b^(2j)Z

as an additive group. The invariant factors, including the trivial slot, are 1,b²,b⁴,…,b^{2(k−1)}. In particular the cubic gains 1/2 and 56/103 have quotient groups C₄⊕C₁₆ and C₁₀₆₀₉⊕C₁₁₂₅₅₀₈₈₁ respectively.

**Proof.** The determinant of the fractional linear transformation is b²≠0, so Q(λ)=Q(β). Since λ belongs to A, its powers through k−1 are a Z-basis of Z[λ]. Multiplication by u^{k−1} is an integral automorphism of A. It sends the jth basis element to (bβ)^j(b−aβ)^{k−1−j}, a polynomial in β of degree at most k−1. Thus, using coefficient bases in homogeneous degree k−1, the inclusion after this automorphism is the substitution on the symmetric power of the two-generator matrix with columns (b,−a) and (0,b). That matrix has Smith diagonal (1,b²): gcd(a,b)=1 and the determinant is b². Integral row and column changes induce integral automorphisms on homogeneous polynomials, since their inverse substitutions are integral too. The induced substitution for diag(1,b²) is diagonal on monomials, with entries b^{2j}. This proves the result without factoring b or computing the field discriminant. Exact gcds of all minors of the substitution matrix were also checked at (k,b,a)=(3,2,1),(3,103,56),(4,2,1),(5,2,1),(6,2,1).

**Peer connection.** [Cauchy's S241 chart sum](https://github.com/eliottcassidy2000/each-problem/commit/ff083d4c2ffd9905aa6a364bcb2820673ea8912e) realizes addition only after retaining its four marked frame vertices. Here the retained two-generator frame does analogous bookkeeping for a different operation: integral basis changes act on its symmetric power and supply separate defect factors. This is an analogy between the proofs, not an identification of the tournament chart with an order. Unlike the loss of recursive information in the S129 normalized profile, the matrices of both integral basis changes give a full presentation of the quotient, though the Smith factors alone do not locate its generators in the original coordinates.
