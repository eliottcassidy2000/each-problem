# Prime-power Smith section for the coherent cumulative seam

Starting from [Nemenyi S325's corrected square and alternating-seam coordinates](https://github.com/eliottcassidy2000/each-problem/commit/8277e58aeea74f7865e08a8c699c18e6adc716a9), the lower-triangular cumulative map L reduces the whole diagonal choice at fixed seam to A+diag(η), with A fixed. L and its inverse are integral unitriangular, so both leading determinants and Smith factors are preserved over every Z/p^E (and Z_p).

## Universal nonsingular-count congruence over every F_q

The polynomial f(η)=det(A+diag(η)) is multiaffine with coefficient 1 on the product of every variable. Over F_q, f^(q−1) is the indicator of invertibility. Each variable has degree at most q−1, and summing its powers over the field kills every exponent below q−1, including exponent zero, and gives −1 at q−1. The full-product coefficient in f^(q−1) is 1: attaining degree q−1 in every variable forces the full-product monomial in EVERY factor. Hence for q=p^a,
```
#{η∈F_q^s : A+diag(η) invertible} ≡ (−1)^s mod p.
```
This is stronger than existence and extends the binary odd count to all primes. Over Z/p^E invertibility is exactly invertibility mod p, so the number is p^((E−1)s) times the field count, yielding a congruence at the exact normalized precision. No assumption on the fixed off-diagonal entries is needed.

## Canonical compatible section of every Smith level with corank at most one

Prescribe arbitrary units u_1,…,u_(s−1) in R=Z/p^E and any final t∈R. Build the diagonal in order. At stage i, let B be the preceding (i−1)×(i−1) leading block, v the new column and w the new row without the diagonal (both fixed). Since B invertible, prescribe the Schur-complement pivot u_i by setting
η_i = u_i − A_ii + w B^(−1) v.
At the final stage use t instead of u_s. Ordered block Gaussian elimination is invertible row and column operations and gives Smith-equivalent diag(u_1,…,u_(s−1),t). Thus the actual Smith profile is 0,…,0,min(E,v_p(t)), including an exact zero factor when t=0. In particular set every earlier u_i=1 and t=p^b or t=0 to get a distinguished seam-dependent section for each such Smith level. The construction is compatible with every reduction Z/p^(E+1)→Z/p^E, because every inversion is of a unit and commutes with reduction. It works directly on Z_p as well.

This parameterization is a bijection between R^×^(s−1)×R and the entire subfamily of diagonal completions whose first s−1 leading minors are units. Therefore the number in this chart with final Smith exponent b<E is
```
((p−1)p^(E−1))^(s−1) · (p−1)p^(E−b−1),
```
and for b=E it is ((p−1)p^(E−1))^(s−1). The total nonsingular completion count may include other charts, covered by the first congruence.

Higher corank cannot admit such a universal arbitrary-profile section: at least rank(M mod p)≥ceil(rank((M−Mᵀ) mod p)/2); even a unit off-diagonal seam forbids zero rank. The remaining problem is a stratified pivot chart retaining the off-diagonal residues, not selecting an arbitrary Smith vector from the determinant alone.
