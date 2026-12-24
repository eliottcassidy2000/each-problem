# The missing seven-cycle distinction is a named cubic overlap, not a histogram

[Kind-Pasteur March 13 S61](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) finds that the first three nontrivial power sums of a weighted overlap matrix separate seven-cycle counts at order seven and asks where the cubic gap comes from. The explicit witness below reduces the missing information to a weighted triangle term. It does not prove that every ambiguous pair has the same gap.

For an edge i→j, let δ count two-step paths i→x→j, λ count j→x→i, and σ=n−2−δ−λ. Define the symmetric matrix Σ by using σ on the two directed positions belonging to that edge and zero on the diagonal. Then

    tr(Σ²) = 2 Σ_(i<j) σ_ij²,
    tr(Σ³) = 6 Σ_(i<j<k) σ_ij σ_jk σ_ki.

The first is a histogram invariant; the second reads the arrangement of the weighted edges. This distinction is exact, not a consequence of an approximate correlation.

## Two literal boards with the same whole edge-triple histogram

Masks in row i indicate the outneighbors of i. Compare

    A = (102,40,26,81,35,76,22)
    B = (84,37,56,3,74,89,14).

Their entire unordered multiset of (δ,λ,σ) agrees, with multiplicities:

    (0,1,4):1  (0,2,3):2  (1,1,3):4  (1,2,2):8
    (1,3,1):2  (2,1,2):1  (2,2,1):2  (2,3,0):1.

But A has 13 directed seven-cycles and B has 14. The respective (tr Σ²,tr Σ³,tr Σ⁴) are (220,1740,27560) and (220,1788,27336). Hence the reported 48 gap is exactly six times an **8-unit difference in the named triangle product sum** (290 vs 298). This is a recoverable mixed register, even when all the edge triples have already been tabulated.

There is an all-size structural identity for the marked row sum as well. Writing s_i for outdegree, C_i=Σ_{i→k} s_k, the forward paths of length two out of i have total C_i. Paths of length two into i contribute Σ_{k→i}(n−1−s_k). Since Σ s_k=n(n−1)/2, their total with the forward paths is 2C_i+(n−1)(n−1−s_i)−n(n−1)/2+s_i. Subtracting this from (n−1)(n−2) gives

    Σ_{j≠i} σ_ij = (n−2)s_i +(n−1)(n−2)/2 −2C_i.

At seven this is precisely the archive's 5s_i+15−2C_i. Thus the first transport sees the sum of beaten-neighbor scores, and the cubic read sees how three transported rows meet.

To verify the witness, compute the two length-two counts per named pair directly, then enumerate the six nonzero labels after the fixed start 0, keeping allowed permutations with a final arc back to 0. Each Hamilton cycle appears exactly once. Matrix traces are direct integer products. Three roots: S61's simplex registers, S60's nonregular transported score defect, and S64's marked triangle correction to traces. This example does not prove a universal seven-cycle reconstruction formula or a higher-order bound.