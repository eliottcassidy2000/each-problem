# Outside letters of the shared Witt jet chart are simultaneously coordinate

This is a theorem for the common translated spectator presentation of the [marked rule in M56484](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M56484.lean), refining the [fixed-ambient-K calculation](https://github.com/eliottcassidy2000/each-problem/commit/8cbffd1dc10bd2807b37c932bd4424236c8c7d0a) and the [free-P envelope](https://github.com/eliottcassidy2000/each-problem/commit/bd963f595e3949c4d7d4696507b46269cb8255fd). It does not supply the arithmetic prime or prove joint coordinatization for all the inside letters.

Give the coordinates positive weights. Let T index the variables in the extra marked sum cap, and let S* be represented by the polynomial space of total weighted degree <N modulo monomials of T-weight >h. Write [f] for its projected class. For a depth-one index i set
```
U_i = [(x_i+a_i)^r_i · {polynomials of weighted degree < N-r_i}].
```
This is the annihilator of the restricted origin atom in the shared primal model: before projection it is the common-center vanishing ideal truncated to the ambient degree, by one-variable Hasse division in each spectator coefficient. Coincident centers are allowed. Repeated thresholds for a given outside coordinate work as long as the translation a_i is the same, as it is for the common origin.

Use outside powers of y_j=x_j+a_j for j∉T (arbitrary unmarked letters can be left unchanged), and leave inside letters x_j unchanged. **This is a legitimate basis after both cuts:** the triangular outside translation and its triangular inverse preserve the total weighted-degree filtration and the T-cap subspace being projected out, because only outside exponents change. Thus S* is the direct sum over outside multiindices α of y^α times the inside space of total weighted degree <N−w(α), with its unchanged T cap.

* For i outside T, U_i contains precisely the **whole** blocks with α_i≥r_i and is zero on the others. This follows simply by divisibility by y_i^{r_i} in the new coordinates; allowed degrees and projection are still literal.
* For i inside T, U_i remains block diagonal, by applying the same one-variable multiplier in the inside space with the now-smaller total cap. In particular if a_i=0 and r_i>h, as in the source for an inside mark with r_i=⌊(θ+g_i)N⌋+1 and h=θN, it vanishes.
* D_i=Ann(U_i) in S therefore splits across these same dual blocks. When every nonzero inside shift is absent, the D_i are simultaneously coordinate. In general only the inside shifts can produce a distributivity defect, and this happens within one inside block, not between blocks. If at most two nontrivial inside flags occur in a block, a simultaneous basis of that block exists by taking bases of their common intersection and separate complements, then completing.

## Consequence for the free-P maximum

For the objective Σβ_i dim(V∩D_i)−(B−γ)dim V with V⊇c and β_i≥0, assume c is block-split in this basis (e.g. c=0). Replace V by its associated graded under any ordering of the block flag. The dimension of V is unchanged, containment of c persists, and each dim(V∩D_i) can only grow: gr(V∩D_i) injects into gr(V)∩D_i. Thus the optimum can be taken block split and factors into a sum of independent block maxima. The outside i contribute either β_i dim(V_α) or zero, just changing the coefficient of dim(V_α); there is no outside incidence left to optimize. The hypothesis on c is not automatic: a non-split forced c cannot be replaced by its associated graded for this argument. No unrestricted factorization of the literal arithmetic rule or P bank is inferred.

## Archive parallels

- [Shared carry rank](https://github.com/eliottcassidy2000/math/blob/773f3d22bc527b9e292e6ad5275ec64e784e51d5/research/littlewood-tournament-carry-shared-bit-optimal-rank.md): preserve the exact family of surviving masks after changing a basis, not just an aggregate rank.
- [Selector meets and orbit joins](https://github.com/eliottcassidy2000/math/blob/47a675dd5bd9ecafdd7661137adb113720dba4e4/research/tt-rigidity-recursive-selector-meets-and-orbit-joins.md): a literal finite split does not authorize an ambient completion.
- [Origin-gap versus maximum-gap](https://github.com/eliottcassidy2000/math/blob/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0/05-knowledge/results/lrc_Egap0_direct_opus_S133.out): holding an origin mark fixed changes the optimization; likewise here one must not erase a non-split c.
