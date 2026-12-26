# Transfer 1677 — Converse symmetry has an exact binary quotient of marked starts

Source: https://github.com/eliottcassidy2000/math/commit/26c070fd3cb58befa40711b70ec7ea0144b63b2e. The archived H(T)=H(T^op) reversal bijection extends to a named anti-involution.

## The theorem
Let rho be an involutory anti-automorphism of a tournament on 2m or 2m+1 vertices, m≥1. Its two-element orbits are i0,i1, and there is at most one fixed vertex. Let F_i count Hamilton paths fixed under applying rho and reversing their order, starting in pair i. Form a tournament Q on the m named pairs with adjacency modulo 2
q_ij = 1 + A(i0,j0)+A(i0,j1) (mod 2).
Then F_i modulo 2 equals the parity of the number of Hamilton paths in Q starting at i. Consequently the set of named pairs with odd F_i is always odd-sized, and **every odd subset of the pairs is realizable**.

## Proof
The first half of a fixed path visits exactly one representative of each pair, in some pair order. The second half is forced; the final condition on the first half is either that its last representative beats the fixed center, or (even order) that it beats its own mate. In either case the terminal two-entry column v has exactly one 1.

Between pairs i,j the two-sheet matrix over F2 is
M_ij=[[a,b],[1-b,1-a]], by the anti-automorphism law. Its column sums are both 1+a+b. So (1,1)M_ij=q_ij(1,1). Complementing and transposing the interpair matrix gives q_ji=1+q_ij. Relabeling either sheet leaves q unchanged. Multiplying the matrices along a specified pair order and contracting by (1,1) on the left and v on the right gives exactly the product of the quotient arc indicators, since (1,1)v=1. Summing all pair orders with given first pair proves the parity claim. The Rédei oddness theorem on Q proves total oddness.

Conversely any Q can be lifted: for each i<j choose a and b with 1+a+b=q_ij, and fill complementary transposed entries; choose internal arcs and center arcs freely subject to rho. For any odd nonempty S of pair names, make Q on S the cyclic interval tournament (including singleton), and put its entire block before a transitive tournament on the other names. Every Hamilton path starts in S. Rotation on S makes its start counts equal, and Rédei oddness and |S| odd force each count odd. This proves complete realizability.

The quotient is binary, not an integral path-count identity. It is invariant under changing the names of the two sheets; the actual count within each sheet can vary. It is also about a specified anti-involution, not the uniform ensemble of self-converse isomorphism classes.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872 — opus-2026-03-16-S90y: RAPIDITY IS EVERYTHING — the tournament IS special relativity
- https://github.com/eliottcassidy2000/math/commit/b8075fdd6071f47da63a8ec9abc778275f7c6db1 — opus-2026-07-01-S23: Lefschetz makes the hard side easy -- Borsuk-Ulam obstruction dual to Gauss-sum exactness; Paley skew spectrum = {0,+-i sqrt p} = Gauss sum (Frobenius/Weil trace, verified p=3..23); dilation L(phi_v)=1-v = resonance count; hard-side certificate = Lefschetz/Weil trace (Gauss/Ramanujan) not a fixed point; HYP-3815 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/ac31bacf27b91ad4de4bb0b5e1f6cbf324237f16 — opus-2026-10-13-S25: five manuscripts digest; THM-4627 Chowla for Collatz (Haar lag laws, density-one equal-time coalescence of n and n+h, parity correlations -> 1, log-periodic parity bias of tau found); THM-4628 Kloosterman-forced residue colourings at every fixed prime of Q(zeta55); HYP-9258; LMFDB 910.a4 / 364.a1; sidecar; audited (MISTAKE-597); close-out
The Gauss-sum spectrum forgets named endpoint types; the two-sheet quotient preserves the parity read with no spectral assumption. The archive's Cayley rapidity multiplies scalar transfers, whereas here the common left eigenvector gives exact F2 closure. The Haar Collatz read has a different probabilistic scope, not a deterministic parity proof.
