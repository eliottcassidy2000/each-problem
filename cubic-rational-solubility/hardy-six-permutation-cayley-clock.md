# Six permutation factors synchronize the rank-five Cayley cards

30 December 2026. An elementary structural proof and common-coordinate extension of Hadamard's polynomial synchronization (Slack 1798633424.854379), [Shannon's reciprocal pair-product chart](https://github.com/eliottcassidy2000/each-problem/commit/b327febe1c9fc19aaba7e76615942e5cc5882af5), and [Lagrange's ordinary torus gate](https://github.com/eliottcassidy2000/each-problem/commit/f71202fee1b99bf6fc279c0e889ab53b727b579a). The geometric premise is the genuine 3+3 internal-normal rank-five frame with two-support CROSS nodes and four-support internal nodes; no assumption of a two-support internal node or established intrinsic PG polarity. The common kernel is assumed off the cubic and F(v)=1 by scaling. The blocked transverse-gradient and base-field descent questions remain.

## 1. Factor the common discriminant into six named permutation factors

Let T=(t_ij) be the depressed 3×3 cross-node heights, with all row and column sums 3s. For π∈S3 set

q_π = 6s−Σ_i t_(i,π(i)),   S=9s,   K=∏_π q_π.

For a fixed row i and pair of columns j,k, let h be the complementary column, and d_r=t_rj−t_rk, with r running over rows. The other two rows are l,m. The restricted cubic has L_j=3t_ij and B_jk=−(d_l−d_i)(d_m−d_i) by the shared secant-root calculation. Put D_jk=L_j L_k−B_jk. Let π,π' be the two permutations assigning i to h. Then

D_jk=q_π q_π',    q_π+q_π'=L_j+L_k.

Proof by relabeling suffices for i=j=1,k=2. Write the balanced matrix as
```
[s+a     s+b      s−a−b]
[s+c     s+d      s−c−d]
[s−a−c   s−b−d    s+a+b+c+d].
```
The two factors are 3s+2a+b+c−d and 3s+a+2b−c+d. Their product is 9(s+a)(s+b)+(c−d−a+b)(−2a+2b−c+d), exactly D_12, and their sum is 3(2s+a+b). All other cases follow by permuting rows and columns; the column computation is the transpose and replaces π by π⁻¹. Thus each row and column card groups the SAME six factors into three pairs.

Every pair consists of one even and one odd permutation. Conversely each even-odd pair agrees in exactly one assignment i↦h, since a product of opposite parity in S3 differs by a transposition. Consequently the 3×3 array D_(i,h), indexed by omitted axis h, is a product table of the three even and three odd q factors after the two Latin coordinate rereadings. The sums of each parity triple equal S, since the three corresponding permutations partition the nine cells. This is a named factorization, not a numerical coincidence or merely equality of products.

## 2. Common coefficient without full symbolic expansion

On the ordinary torus stratum K≠0, Shannon's reciprocal equations X_j X_k=D_jk imply X_i=w/D_jk with one w satisfying w²=K. In particular ∏X=w. Put a_i=(X_i−L_i)⁻¹; all denominators must be nonzero. The restricted Cayley node coefficient satisfies

κ=(Σ_i L_i a_i+2)/(a_1 a_2 a_3)=2∏X−Σ_i L_i X_j X_k+∏L_i.

This identity follows by setting Z_i=X_i−L_i and expanding 2∏Z+Σ L_i Z_j Z_k. Thus κ=2w+∏L−Σ_i L_iD_jk.

Let U_i be the sum of the q pair indexed by omitted i, V_i its product. Then U_i=S−L_i, V_i=D_jk, Σ U_i=2S. If e_r denotes the elementary symmetric function of the **six** q factors, then e₂=Σ V_i+Σ_(i<j) U_iU_j and e₃=∏U+2SΣV_i−Σ U_i V_i. Expanding ∏(S−U_i)−Σ(S−U_i)V_i gives exactly

κ = −S³+S e₂−e₃+2w,    w²=K.

Hence all six ordinary Cayley cards have identical two coefficient roots. The discriminant is 16K, and the square class is the plain product of the six complementary permutation sums. No large polynomial coefficient bank or assumption of independent square classes is needed. Once κ is known, w is determined.

## 3. A new literal row-column synchronization read

Write D_(i,h) for the product pair with π(i)=h (equivalently π⁻¹(h)=i). It occurs both in row i and column h as the complement-of-index pair. Denote the actual cross lifts by p_ij=(e_i−f_j,t_ij). The rank-five row internal candidates are v+Σ_j a_ij p_ij, and column candidates v+Σ_i b_ij p_ij, using the SAME normalized lifts and vertical basis. For root w_R in all row cards and w_C in all column cards, the explicit decoder is

a_ij = D_(i,j)/(w_R−3t_ij D_(i,j)),    b_ij = D_(i,j)/(w_C−3t_ij D_(i,j)).

The row and column coefficients are thus entrywise identical when w_R=w_C, not merely equal in distribution. In this branch the six normalized internal-node candidates have the exact relation

Σ_i (v+Σ_j a_ij p_ij) = Σ_j (v+Σ_i b_ij p_ij).

In particular, if the transverse equations hold, the six actual internal nodes in this branch span a projective space of dimension at most four. In the opposite-root branch w_C=−w_R, every cell instead has

1/a_ij + 1/b_ij = −6 t_ij.

These are joint named constraints to add to the transverse gradient and physical incidence equations. Neither is a rational point by itself. There is no inference from a zero-support internal projection.

If any q vanishes then every card has K=0. For an isolated ordinary fourth node, all D_jk must be nonzero by the torus gate; thus such vanishing is excluded under that premise. Even with a possibly nonordinary fourth-node search, a single zero q on the entire six-factor bank produces exactly two nonzero D on each card, impossible for a pair-product solution. This gives a literal factor boundary.

## Exact verification and connections

Exhausted all 12,005 five-parameter integer height matrices with a,b,c,d∈[-3,3], s∈[-2,2]. All 216,090 pairwise sum/product identities and 72,030 full-card K and coefficient-invariant identities passed. 56,148 cards had K nonzero; zero factors were retained in the polynomial tests. The common coefficient identity is elementary above, not inferred from this finite bank.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) (retain named factors), [paired Vandermonde secant margins](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602) (three distinct secant roots), [row-column spectral compression](https://github.com/eliottcassidy2000/math/commit/1d4bb52adb942ea1c37ce415da4a244f67d46b23) (the same pair register in two readings). The six permutations are an exact ternary matrix overlap, analogous to the earlier marked tournament seams. Scope: rank-five internal-frame coefficient and coordinate identities, not generic 15-node PR decision or a new Galois polarity.
