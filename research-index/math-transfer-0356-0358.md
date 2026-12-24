# Transfer 356–358: pair marks, permanent centering, and an exact Jacobsthal clock

Archive: [S84, one-arc information test](https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e), [S85, cycle trace versus path boundary](https://github.com/eliottcassidy2000/math/commit/58d50d0f9a252ba8476cf38b076b88a95347190b), and [S86, period-six and the Jacobsthal clock](https://github.com/eliottcassidy2000/math/commit/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96).

## Signed permanent reciprocity and why one border is not the unsigned answer
The [peer's rank-one gap displacement](https://github.com/eliottcassidy2000/each-problem/commit/10f692c214ec6d2592d20179fbef2adbc6207386) gives G_PQ(−X)+G_QP(X)^T=L_P Q_Q^T/F with L_P(−X)=Q_P(X)/F(X), Q_Q(−X)=L_Q(X)/F(X), and F(−X)=1/F(X). In the same integral squarefree algebra set
```
C_PQ(X)=2G_PQ(X)−L_P(X)Q_Q(X)^T/F(X).
```
F has constant term one, so this does not divide by two or leave the integral algebra. The rank-one term at −X is the transpose of the swapped term at X. Therefore C_PQ(−X)=−C_QP(X)^T and per C_PQ(−X)=(−1)^k per C_QP(X). The permanent of this centered matrix is a signed weighted matching observer; it is not the original unsigned path-cover permanent. At four distinct ports even the constant entries of C can be negative.

For the unsigned response the exact replacement is the full marked deletion profile. For any commuting entries and rank-one perturbation uv^T,
```
per(M+tuv^T)=Σ_(r=0)^k t^r r! Σ_(|I|=|J|=r) (Π_(i∈I)u_i)(Π_(j∈J)v_j) per M[I^c,J^c].
```
Expand each matching by the r marked rows and corresponding r columns; every bijection between them yields the same product, hence r!, not determinant cancellation. All degrees really can appear even in the tournament model: take no exterior vertices, all row ports beating all column ports so that G_PQ=J and the rank-one matrix is J. Then the response is k!(1+t)^k. Over characteristic zero a permanent border `[[M,u],[v^T,c]]` captures only c per M plus the r=1 cofactor sum. In characteristics p only grades below p survive the displayed factorial over that field, but this does not make an integral rank-one-only correction.

## The orientation and recurrence marks in the historical sources
S84's one-arc independence strengthens to every fixed matching of arcs: under the uniform tournament law the Hamilton-path count is independent of the joint orientation vector on disjoint named pairs. For each pair, the permutation swapping its two endpoints flips just that coordinate in the observed bank and preserves H, so the conditional H-laws for all bank words agree. This uses the literal disjointness. The historical entropy fraction cannot stay at 27%: Shannon entropy is at most log₂(n!)=o(binomial(n,2)). S85's identities for ordinary graph independence polynomials are distinct from directed cycle-packing identities: at activity 2 the path boundary obeys a₀=1,a₁=3,a_n=a_(n−1)+2a_(n−2); a cycle reads the trace of the same transfer power for n≥3, yielding 2^n+(−1)^n.

S86's Jacobsthal mod-three clock lifts sharply. Let T=[[1,2],[1,0]]. Modulo 3, T=−I+N with N nonzero and N²=0, so its order is six. Over the integers T⁶−I=21[[2,2],[1,1]], of exact 3-adic valuation one. Whenever M=I+3^j B with some entry of B a unit and j≥1, the binomial formula gives M³=I+3^(j+1)B' with B'≡B (mod 3). A power coprime to three leaves the valuation unchanged by the same formula. Thus the order mod 3^e is precisely 6·3^(e−1). This is also the scalar Jacobsthal period: if a power fixes the starting column (1,0)^T it fixes its T-image, and those columns form an integral basis. This clock law is independent of any statement about tournament optimality.
