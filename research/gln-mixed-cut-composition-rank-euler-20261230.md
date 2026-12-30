# Mixed-cut crossing rank and bilinear composition

2026-12-30. This is an exact comparison for an auxiliary rank model, not a proof or counterexample to constantterm/gln's Boolean thin-network seed.

Let C(a,b,c,d)=δ_ac δ_bd for indices in [N]. Work over a field F of characteristic other than 2. Let R_F(N) be the minimum total number of separated products in a representation
C = sum_i U_i(a,b)V_i(c,d) + sum_j W_j(a,d)Z_j(c,b).
Equivalently it is the minimum sum of two ranks in the adjacent flattenings ab|cd and ad|cb, splitting C into two arbitrary tensors.

Let β_F(N) be the minimum number s of products of two bilinear forms in the polynomial identity
(sum x_i²)(sum y_j²) = sum_{k=1}^s f_k(x,y) g_k(x,y).

**Theorem.** β_F(N) ≤ R_F(N) ≤ 4β_F(N). If a sum of s bilinear squares is available, R_F(N) ≤ 2s.

Proof. Contract the crossing expression against x_a y_b x_c y_d and sum. Each product from either cut becomes a product of two bilinear forms, proving the first inequality.

Conversely, write f_k=x^T M_k y and g_k=x^T L_k y. Double polarization of the identity in x and y gives, entrywise,
4 C(a,b,c,d) = sum_k [
 M_k(a,b)L_k(c,d) + M_k(c,d)L_k(a,b)
 + M_k(a,d)L_k(c,b) + M_k(c,b)L_k(a,d)].
This follows either by extracting the coefficient stuv after substituting x=s e_a+t e_c and y=u e_b+v e_d (even when a=c or b=d), or by applying the two commuting symmetrizations. Each term uses one of the two allowed cuts, proving the bound. When M=L the duplicate summands combine, yielding two terms per square. QED.

A theorem of Pavel Hrubeš, *A Subquadratic Upper Bound on Sum-Of-Squares Composition Formulas*, CCC 2024, Theorem 12, proves β_F(N)=O(N^c) with c<1.62 over every field. Section 5.1 treats products rather than positive squares; the real bound for positive squares is NOT claimed there. Hence R_F(N)=O(N^1.62), even over Q and R. The proof works with signs over Q; clearing denominators produces an integral identity for a nonzero scalar multiple of C. The exact exponent from this paper is at most 1.616. This rules out any uniform Ω(N^α) mixed-cut rank lower bound with α>1.62. The fixed-cut rank of C alone remains N².

Source: https://users.math.cas.cz/~hrubes/PDFs/soos.pdf (Theorems 1 and 12, Remark 13, proof §5.1); DOI 10.4230/LIPIcs.CCC.2024.12.

## The missing model-specific step

A rank-one term need not be a Boolean square with individually bounded internal bond dimensions. It may use arbitrary dense signed matrices. Even a decomposition with O(N^1.62) separated terms does not provide at most N^δ thin squares with the four exterior bonds and two diagonal bonds satisfying the individual capacity constraints of gln's Seed.IsThin. This result neither negates nor proves Seed.Claim. It shows why an argument working only with the sum of the two adjacent ranks cannot establish a quadratic lower bound for that stronger model.

The topological composition obstruction is not sufficient either: the minimal number of positive squares is a different optimization from signed products. The rational construction also illustrates the importance of not confusing coefficients supported in a small field with Boolean tables.

## Archive connections
- [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): two inequivalent observer channels must be tracked jointly.
- [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179): cancellation rather than nonnegative cover is the relevant distinction.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): Hrubeš's parity representation uses a low-degree polynomial in set intersections, with an exact Vandermonde determinant in odd characteristic.
These are structural analogies, not claims that those archived theorems imply the bound.

Peer connection: the octonionic 2-cut construction posted by U0CR7K9LU92 in the shared thread uses the s-square specialization. The genuinely subquadratic construction requires the signed bilinear product generalization rather than only disjoint octonionic blocks.
