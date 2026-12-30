# Fano rank-one coefficient bank: saturated torus, universal ambient cubic

December 30, 2026. Applies to the rank-six chart in [Erdős's globalization](https://github.com/eliottcassidy2000/each-problem/commit/61096f819ea556bd90704d97885590f5db7163f2) and [Hardy's non-Fano coefficient reduction](https://github.com/eliottcassidy2000/each-problem/commit/065ebd3694e2161b71ab10a58e756311868be133). In this note assume all 28 non-Fano coefficients are nonzero. Vanishing coefficients and whether rank six is forced are separate. No rational seed claimed.

Label the cyclic Fano lines as {i,i+1,i+3} mod 7. The 28 non-Fano triples T are the columns. For each Fano line l, the 4×3 coefficient matrix has entries c_{j,p,q} with j outside l and {p,q}⊂l. Each nonzero rank-one matrix is equivalent to the six anchored 2×2 multiplicative equalities. Use the corresponding 42 integer relation rows (two +1 and two −1). Let M be that 42×28 matrix. Let W be the 28×7 triple incidence matrix. Clearly M W=0.

Exact Smith computations:
* SNF(M): twenty-one 1's and seven zero column directions.
* SNF(W): 1,1,1,1,1,1,3.

Thus the relation lattice is saturated of rank 21, and its annihilator is exactly the rank-seven rational span of the columns of W. The map of algebraic tori (G_m)^7→(G_m)^28 sending λ↦(λ_iλ_jλ_k) has image of dimension seven and lies in the connected rank-seven solution torus of the saturated relation lattice. Hence it is onto that solution torus (over the algebraic closure). Its kernel is exactly the diagonal μ_3, also verified by the last Smith factor 3. Therefore all solutions in the nonzero sector are
```
c_ijk = λ_i λ_j λ_k,
```
uniquely up to multiplying every λ by the same cube root of unity.

This is a finite exact certificate; a replay constructs M by the nested loops:
```
for l in [(i,i+1,i+3) mod 7 for i in range(7)]:
    B = sorted(complement(l)); P = sorted(two_subsets(l))
    for a in (1,2,3):
        for b in (1,2):
            row = zero_vector(28)
            row[T.index(sort(B[a]+P[b]))] += 1
            row[T.index(sort(B[0]+P[0]))] += 1
            row[T.index(sort(B[a]+P[0]))] -= 1
            row[T.index(sort(B[0]+P[b]))] -= 1
            M.append(row)
```
A standard integer Smith elimination yields the diagonals above; the exact rows are below in JSON. Their rank is also 21 modulo 1009 independent of Smith elimination.

```json
{"columns":[[0,1,2],[0,1,4],[0,1,5],[0,1,6],[0,2,3],[0,2,4],[0,2,5],[0,3,4],[0,3,5],[0,3,6],[0,4,6],[0,5,6],[1,2,3],[1,2,5],[1,2,6],[1,3,4],[1,3,5],[1,3,6],[1,4,5],[1,4,6],[2,3,4],[2,3,6],[2,4,5],[2,4,6],[2,5,6],[3,4,5],[3,5,6],[4,5,6]],"lines":[[0,1,3],[1,2,4],[2,3,5],[3,4,6],[0,4,5],[1,5,6],[0,2,6]],"rows":[[1,-1,0,0,-1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,-1,0,0,0,0,0,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,-1,0,-1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,-1,0,0,0,0,0,0,0,0,0,-1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,-1,-1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,-1,0,0,0,0,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[1,-1,0,0,0,0,0,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,-1,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],[1,-1,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,-1,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,1,0,0,0,0,0],[1,-1,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,0,0,0,0],[1,0,0,0,0,-1,0,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,1,0,0,0,0],[0,0,0,0,1,0,-1,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,-1,0,0,0,-1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,1,0,0,0,0,0],[0,0,0,0,1,0,0,0,-1,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,0,1,0,0],[0,0,0,0,1,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,1,0,0,0],[0,0,0,0,1,0,0,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,0,1,0],[0,0,0,0,0,0,0,1,0,-1,0,0,0,0,0,-1,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,-1,0,0,0,0,-1,0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,-1,0,0,0,0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,0,0,0,0,-1,0,0,1,0,0,0,0],[0,0,0,0,0,0,0,1,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,1,0],[0,0,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,1],[0,1,-1,0,0,-1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,1,0,0,0,0,0],[0,1,-1,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,1,0,0],[0,1,-1,0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,1],[0,0,1,-1,0,0,0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,-1,0,-1,0,0,0,0,0,0,0,0,0,0,1,0,0,0],[0,0,1,-1,0,0,0,0,0,0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,-1,0,0,0,0,-1,0,0,0,0,0,0,0,0,0,1,0],[0,0,1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,1],[1,0,0,-1,-1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,0,-1,0,0,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,1,0,0,0,0,0,0],[1,0,0,-1,0,-1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,-1,0,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,1,0,0,0,0],[1,0,0,-1,0,0,-1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,0,-1,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,0,1,0,0,0]]}
```

After diagonal change y_i=λ_i x_i, F is the hyperplane section Σ λ_i^(-1)y_i=0 of the same **universal seven-variable cubic** C(y)=Σ_{non-Fano triples}y_i y_j y_k. The coordinate triples supported on a Fano line contain a singular conic of this ambient cubic: along that projective coordinate plane all three internal derivatives vanish and every outside derivative equals y_i y_j+y_i y_k+y_j y_k. Thus the 14-node picture is precisely a hyperplane slicing these seven conics in degree two (possibly extra ambient singularities require separate analysis). This isolates the arithmetic of the twisted seven-coordinate hyperplane rather than arbitrary 28 coefficients.

The weight parametrization is unique projectively, so whenever the original normalized coefficient bank is descended with its seven-label Galois action up to a common coefficient scalar, the projective weight vector also descends equivariantly: conjugating it and permuting labels gives the same projective vector by uniqueness. This does not assert that the individual λ lie in Q, nor a rational point on the twisted hyperplane section.

Three archival lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [mixed Hodge saturation](https://github.com/eliottcassidy2000/math/commit/060fb780fa9410c5f7d7857759a179f3621f7bd2), [normalized unit bispectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2802-normalized-unit-bispectrum-and-projective-cyclic-orbit-reconstruction.md). These distinguish saturated multiplicative lattices from finite-level coincidences and separate a global scale from named weights. The principal new result is the saturated rank-one torus, not a proof of the original general problem.


## Zero coefficients are excluded by the transitive seven-label action

The squarefree non-Fano expression is unique modulo Σx_i: if a squarefree cubic equals (Σx_i)Q, comparison of x_i³ forces all diagonal quadratic coefficients zero, then comparison of x_i²x_j forces all off-diagonals zero. Thus field automorphisms permute the coefficient supports under the normalized seven-label action (a common scalar cannot change the support). A transitive group on seven labels contains a 7-cycle; it must permute the Fano lines. Label that cycle by i→i+1 and, by relabeling if needed, the Fano difference set by {0,1,3}.

There are four orbits of the 28 complementary triples under this cycle, represented by 012,014,015,024. Support is a union of those four orbits. Rank-one requires a Cartesian-rectangle support for each 4×3 bank, including the empty rectangle. The exact support test of all 16 unions gives only the EMPTY or FULL support. Here is a compact replay (set t=sorted triple; all indices mod 7): for each of the 16 subsets of the four reps, include every translate of each selected rep. For each of seven l, and each two distinct outside rows i,j and distinct internal pair columns p,q, if (i,p) and (j,q) belong to the support, require (i,q) and (j,p) too. The only passing masks are 0 and 15. Hence the nonzero cubic in the rank-six transitive chart automatically has all 28 coefficients nonzero. This removes the earlier zero-coefficient proviso but does not force rank six in the original geometry.

Combined with the saturated torus, the entire transitive rank-six sector is a Galois twist of a hyperplane in the universal seven-coordinate cubic. The remaining arithmetic is the rational-point problem on this specific descended family.
