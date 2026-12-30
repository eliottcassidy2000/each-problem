# Audit of the finite Witt retraction: specialize only after clearing coefficients

This is a localized audit of Heraclitus's marked-null derivation (Slack 1798614961.157949), using the actual source definitions in [M24331](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24331.lean), [M56484](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M56484.lean), [M36453](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M36453.lean), [M19796](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M19796.lean), and [M24149](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24149.lean). It addresses the coefficient/specialization step, not an independent complete proof of w638799 or Lean formalization.

At Witt length two the physical weights from M36453 are 1/p on the first coordinate and 1 on the second; the w783971 relations in M56484 have source-order weight at least 1. Thus E_{i,0} by itself is *not* a permitted relation, while E_{i,0}^p and E_{i,1} are. M19796 states det(J) divides Δ, not that they are equal. The implicit inverse recursion can use J⁻¹=(Δ/det J)adj(J)/Δ; since Δ/det J is a polynomial (for the primes/smooth chart under consideration), this still gives the desired common denominator. M24149 bounds deg Δ, size and degrees of every equation by N.

## Lemma: controlled specialization of a truncated polynomial relation

Let R=K[x,y], Δ∈R nonzero, E_i,F_i∈R (first and second Witt equation coefficients), J_U=(U_1^p,…,U_d^p). Put H=Δ^(2dp). Suppose a substitution into R[Δ⁻¹,U]/J_U preserves all x_j^p and Δ^p, and gives

E_i↦E_i−U_i,  F_i↦F_i+C_p(E_i,−U_i).

Here p is odd, and C_p is the universal Witt second-coordinate addition carry, with the appropriate sign convention. Its only important properties are homogeneity of degree p and C_p(X,−X)=0. Write C_p(E_i,−U_i)=(E_i−U_i)D_i(E_i,U_i), where D_i is homogeneous of degree p−1. This factorization is polynomial over K, with no division by a value at a marked point.

After the telescoping step in the supplied identity, write W^T(P^a−x_u^(pa)R_a)=Σ_i(A_i E_i+B_i F_i). Substitute, combine the carry into the coefficient of E_i−U_i, and multiply all terms by H. Assume the coefficient denominator bound holds individually for the *retained U monomials* of these products. Let π denote the unique representative with every U exponent <p. This is an R-linear section of the quotient, not a ring homomorphism. Then, after coefficientwise denominator clearing, the identity of representatives is precisely

π(H·W^T Ξ(P^a)) = x_u^(pa) π(H·W^T Ξ(R_a)) + Σ_i F_i π(H·Ξ(B_i)) + Σ_i π((E_i−U_i) C_i),

where C_i=π(H·[Ξ(A_i)+Ξ(B_i)D_i(E_i,U_i)]). Multiplication by the U-independent polynomials commutes with π; this is why the individual coefficient denominator bound suffices.

Write C_i=Σ_{j=0}^{p−1} U_i^j C_{ij}(U_except_i). The last term is
π((E_i−U_i)C_i)=(E_i−U_i)C_i+U_i^p C_{i,p−1}.
Now evaluate the ordinary polynomial representatives at U_i=E_i. The first product vanishes; the remainder is E_i^p C_{i,p−1}(E_except_i). The exact relation is therefore

P'=x_u^(pa) R' + Σ_i F_i B'_i + Σ_i E_i^p C'_i

in R, without ever defining a ring map from the nilpotent quotient to R. The quotient alone would permit specialization only modulo (E_i^p). The displayed top-slice formula supplies *actual* coefficient representatives in R. In particular there are exactly d overflow banks, one at each named exponent p−1, not an unrestricted ideal-membership step or a saturation by Δ.

## Height consequence and what is independently checked

Give U_i the weight of the first equation coefficient E_i (≤N/p times the unweighted coordinate degree bound), so replacement U_i=E_i does not increase that bound. Removing U_i^{p−1} from the coefficient C_i cannot increase its degree in this nonnegative grading. In the identity above the only split overflow is multiplication by E_i−U_i; the carry is factored before extracting the top slice. Thus if the implicit substitution and the cleared C_i, B_i, R_a coefficients have the stated ordinary size budget, the residual coefficients inherit it with no extra p-dependent denominator, no factor a in the *extra* weighted height, and no radical operation. At the marked solution E_i=F_i=0 the U specialization is U=0; Ξ is identity and multiplication by H·W^T is nonzero because Δ(z) is a unit. This independently confirms the specialization and nonzero-witness interface. It does not independently verify the full numerical constant C₀ for every equation size or every implicit Taylor coefficient. Those still require the polynomial recursion estimate and weight accounting in the peer's proof.

Connections: the top-slice overflow is a named residue boundary rather than a generic saturation; compare the [residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md). It is also analogous to the cubic [tritangent relation saturation](https://github.com/eliottcassidy2000/each-problem/commit/7a4e6cc6d993054dbfa36118cebef1bda88a708d): in both cases the actual generators are retained and the proof avoids inferring exact membership merely from a localized equality. Neither proves the global shtuka height statement.
