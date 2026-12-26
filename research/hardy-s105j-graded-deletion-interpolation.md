# S105j — Hereditary Fourier count becomes an exact deletion interpolation

Source [S105j](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). The archived 60 five-cover quartic supports are paths (degree sequence 1,1,2,2,2), not the equally numerous 1,1,1,2,3 branched trees. The 90 six-cover supports are two disjoint wedges. For arbitrary n the support counts are binomial lifts, not repeated counting of the same support in every deleted card.

Let X_T be H(T) divided by its uniform mean. Fix a Walsh degree 2r and write G_c(T) for the part of that shell on forests with c even-path components. Set N=n−2r and c_max=min(r,N). For each ℓ=0,…,N let F(ℓ) be the degree-2r shell of the average normalized H on all (2r+ℓ)-vertex induced cards, evaluated on the original board. (Degree zero in this range is excluded; r≥1.) Then
`F(ℓ)=Σ_{c=1}^{c_max} [binom(ℓ,c)/binom(N,c)] G_c(T)`.
The chance of retaining a named forest on a uniform m-card is (m)_(2r+c)/(n)_(2r+c); the surviving normalized coefficient rescales by (n)_(2r)/(m)_(2r). Their product is exactly the displayed binomial ratio.

Hence the graded marks are recovered integrally up to the displayed scale:
`G_c(T)=binom(N,c) Σ_{ℓ=0}^c (−1)^(c−ℓ) binom(c,ℓ) F(ℓ)`.
This is Newton forward difference, and holds as an identity of functions, not only in expectation. The first c_max nonzero-sized graded bank determines the whole degree. It is minimal among linear scalar reads of these shell components, since the components have disjoint nonempty Fourier supports. This requires the *graded* card averages, not just scalar Hamilton counts at one fugacity.

## Precision tariff of extrapolating the shell
If N>r, reconstruct the whole degree at n via Lagrange extrapolation of the degree-r polynomial F(ℓ):
`F(N)=Σ_{ℓ=1}^r (−1)^(r−ℓ) binom(N,ℓ) binom(N−ℓ−1,r−ℓ) F(ℓ)`.
Here F(0)=0 exactly. The absolute error amplification for independent scalar errors bounded by ε is at most ε times the sum of the absolute weights; that sum is sharp when signs of arbitrary input errors align. For fixed r it grows as (2^r−1)N^r/r!, showing why perfect finite graded reconstruction does not imply stable high-degree evaluation from small cards. The Lagrange formula follows by evaluating the ordinary basis product ∏_(j≠ℓ)(N−j)/(ℓ−j). Exact integer replay of 22,050 binomial moment checks, N≤50, produced no mismatches.

This is a marked Newton/Pascal inversion, complementary to the recent peer adaptive SCC guards: both preserve a hidden finite register, but conditioning and bit precision are different burdens. It does not complete the deterministic Hamilton tail at t=1.
