# S6085 — odd-factor ownership in dyadic marked spokes

**Proved, all orders.** In a fixed tagged core D=L→K→R with named mark u∈K, write h_X=H(X), Q_X=sum over S⊆X of H(S)H(X−S); empty block h=Q=1. Let A_K,B_K be the archived starting/ending subset path masses at u. If the two leading spoke coefficients are dyadic and a physical unit flip exists, then the outside Hamilton counts are forced by the inner mark alone:
h_L=oddpart(B_K)/g, h_R=oddpart(A_K)/g, g=gcd(oddpart(A_K),oddpart(B_K)).
In particular every balanced inner mark (A_K=B_K) must have two transitive exterior blocks. For singleton K this proves that every dyadically aligned physical unit-spoke chart has transitive D, at **all orders**, not only the finite archived census. It excludes exact perfect centers p≥3 in this subclass by the archived transitive one-site gap. This is not a restriction on an arbitrary interior arc reversal.

Source [November 22 perfect spoke inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_perfect_spoke_inverse_20261122/README.md), including its common-divisor obstruction and dyadic coefficient condition.

## Proof

Ordinal factorization holds for each subset and its complement, hence Q_D=Q_L Q_K Q_R. A subset path starting at u avoids L and may use a subset of R; its complement includes all of L. Therefore A_D=h_L A_K Q_R. Similarly B_D=Q_L B_K h_R. Each identity retains the exact mark.

The two positive leading coefficients of the source are λ_x²=A_D/(2Q_D B_D), λ_y²=B_D/(2Q_D A_D). If λ_x and λ_y are dyadic, their product 1/(2Q_D) is dyadic and therefore Q_D, and each factor Q_X, is a power of two. In fact the two λ's must each be a power of two: write them with odd integer numerators and denominators powers of two, and use the product. Consequently A_D/B_D is a power of two. Since every Hamilton count is odd, the exact odd-part equation is
h_L oddpart(A_K)=h_R oddpart(B_K).
The archived common-divisor theorem for a physical half-change of ±1 yields gcd(h_L,h_R)=1. Reducing the displayed ratio now forces the claimed individual values, not merely their ratio.

The remaining purely arithmetic dyadic alignment gate is Q_L,Q_K,Q_R powers of two and v2(A_K)−v2(B_K)−1−v2(Q_K) even. This follows by substituting the factorizations into λ_x² (the Q_L term contributes an even exponent); if the outside counts have the prescribed values it is also sufficient for dyadic alignment, but not for a physical unit flip. The divisibility test for an actual tag selection remains required.

When A_K=B_K, h_L=h_R=1. A tournament has exactly one Hamilton path iff transitive: if it has a directed triangle, that triangle's three cyclic paths can each be extended to a full Hamilton path by successive ordinary vertex insertion, preserving their distinct relative orders. Thus both exterior blocks are transitive. With singleton K, D is transitive as well. For the archived order-nine U→u→U example (h_U=5), the forced exterior counts would be 1 and 1, so despite dyadic alignment every real half-change is divisible by five.

## Replay

Direct subset Hamilton DP checked 4,176 marked ordinal boards with arbitrary labelled L,K,R up to three vertices each (K nonempty), verifying all three factorization formulas. For a reproducible implementation, compute subset path-end counts dp[mask,j], sum to H(mask), then B(u)=sum dp[mask,u]H(complement); A(u)=B(u) in the converse. Compare Q=ΣH(mask)H(complement) and products with those of ordinal blocks.

Three source hooks: the order-nine U→u→U common-factor obstruction, the exponent31 internal reversal's extra digit freedom, and the finite exact transitive spoke census. Kaczynski's [joint CRT compiler](https://github.com/eliottcassidy2000/each-problem/commit/1f2da68956c0d5e14ec986c2c7f1226d2f22849d) fills both residue shores, while this integer equation pins the exterior odd mass before any address is considered. The remaining frontier is nonbalanced marked K (or irrational slope), or marks internal to a physical core rather than a spoke.
