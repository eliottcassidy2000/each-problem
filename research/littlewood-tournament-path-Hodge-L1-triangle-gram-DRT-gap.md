# Exact degree-one path Hodge Laplacian from the directed-triangle Gram matrix

Littlewood transfer 394, [Opus S46e](https://github.com/eliottcassidy2000/math/commit/472a3d41570bc6079c1cd7b13bc35f96602eec11), INV-133/134. The primary [Tang–Yau circulant path homology v2](https://arxiv.org/html/2602.04140v2) uses step-word kernels and shift Fourier decomposition; its interval case applies to the cyclic interval tournament (n=2d+1>2d), but its fixed sparse-step results do not automatically apply to arbitrary circulant tournaments of growing step set. [Grigor'yan–Lin–Yau's torsion paper](https://arxiv.org/abs/2012.07302) defines path-complex analytic torsion via Hodge eigenvalues. We provide an exact degree-one Hodge operator on every tournament, and the complete spectral transformation and simple sharp gap on every doubly regular tournament. This is not the ordinary vertex adjacency Laplacian, a higher path-homology result, or a full Ihara-zeta identity.

## Setup and theorem

Use regular GLMY paths over R with the unweighted metric: elementary paths are orthonormal in the ambient path space; Omega_p is given its induced inner product. At p=2 nonconsecutive repetitions cannot occur in a tournament since there is no opposite arc, so the distinct-vertex version agrees at p<=2. Write E for the oriented edge set, d_p for the path boundary on Omega_p, and L1=d1* d1 + d2 d2* on R^E.

For a cyclic triangle C let gamma_C be its edge vector, with +1 on its three actual arcs. Set R=sum_C gamma_C gamma_C^T (the directed-triangle incidence Gram on actual edges), r_e=number of cyclic triangles containing edge e, and D=diag(r_e). Let D^+ have diagonal 1/r_e for positive r_e, otherwise 0.

**Exact formula for every n-site tournament:**

    L1 = n I + 2 R − R D^+ R.

Proof. For an allowed two-path a→b→c, if a→c exists then the path itself belongs to Omega2 and its boundary is the usual oriented transitive-triangle cycle vector e_ab+e_bc−e_ac. Otherwise c→a exists, and the forbidden term [a,c] enforces that coefficients of paths with the same (a,c) have sum zero. Those disjoint endpoint blocks partition Omega2 orthogonally; write their orthogonal projector as I−J/r_e, where e=c→a. Each such path's allowed part of boundary is gamma_C−e, and subtracting the common e has no effect on the zero-sum subspace. The contribution of block e to d2d2* is therefore

    sum_{C contains e} gamma_C gamma_C^T
      − 1/r_e (sum_{C contains e} gamma_C)(sum_{C contains e} gamma_C)^T.

Sum over e to obtain 3R−R D^+ R. Adding transitive-triangle terms supplies the complete oriented-simplex two-boundary Gram plus 2R−R D^+ R. The usual complete simplex has d1*d1 + full two-boundary Gram=nI on its oriented edge space (directly either signs of shared edges cancel, or use the simplicial contraction with the all-ones vector). This proves the formula.

It is important to use the induced metric on the zero-sum blocks, not assign an arbitrary difference-of-paths basis unit norm. The rank-one correction is precisely the eliminated forbidden-face mode.

## Trace, quantitative bound, and spectral transfer

Let c3 be the number of cyclic triangles and E_c the number of edges in one or more cyclic triangles. The block with r_e>0 has centered Gram eigenvalues 2 with multiplicity r_e−1: the uncentered gamma_C vectors in that block have diagonal inner product 3 and off-diagonal inner product 1 (the common edge). Each transitive triangle contributes trace 3. Thus

    tr L1 = n(n−1) + 3 binom(n,3) + 3c3 − 2E_c.

Every R matrix is PSD, with row sum 3r_e. D^(-1/2) R D^(-1/2) on active edges has spectral radius at most 3: it is similar to D^+R which has constant row sum 3 and nonnegative entries. Equivalently R D^+ R <= 3R in PSD order (use the incidence matrix or square-root conjugation). Hence L1 >= nI−R >= (n−3 max_e r_e) I. In particular if max cycle incidence <n/3, real H1 vanishes and we get an explicit positive spectral gap. This is not an integral torsion-freeness statement.

## Doubly regular tournaments: exact and simple smallest eigenvalue

In a doubly regular n=4t+3 tournament, outdegree is 2t+1 and each pair has t common out-neighbors. Hence r_e=q=t+1=(n+1)/4 for every edge (given u→v, count out-neighbors of v not also out-neighbors of u). The formula reduces to the exact spectral pushforward

    L1=nI+2R−R²/q,
    lambda(L1)=n+2rho−rho²/q  for each eigenvalue rho of R.

Because R is symmetric nonnegative with constant row sum 3q, its spectrum lies in [0,3q] and R1=3q*1. The concave quadratic is minimized on that interval at rho=3q, where the value is n−3q=(n−3)/4. This is the **exact minimum eigenvalue, for every doubly regular tournament**. At n>=7 it supplies uniform strict positivity and vanishing real H1. For n3 it is zero, as expected.

Moreover the triangle-overlap graph on edges is connected. Any two outgoing edges v→a and v→b share an incoming witness c→v closing both cyclic triangles: their allowed witness subsets of the incoming star each have size q, while the star has 2q−1 elements. The analogous argument joins any two incoming edges. An actual cyclic triangle joins the two types. Thus each full incident edge star is connected by cyclic-triangle links; the underlying complete graph joins all stars. Perron simplicity makes rho=3q simple, so the minimum of L1 is simple as well. The all-ones oriented edge vector is the named minimum eigenvector (also divergence-free by regularity).

For a circulant DRT the edge translation Fourier transform block-diagonalizes R, hence immediately block-diagonalizes L1 by the same scalar polynomial. The degree-one spectral zeta is exactly sum_{rho: n+2rho−rho²/q>0}(n+2rho−rho²/q)^(-s), and its regularized determinant is the ordinary finite product. This is a concrete transfer from a named incidence matrix to one Hodge determinant. Higher Hodge degrees still enter analytic torsion, so this alone does not establish the entire torsion or its determination by Ihara/Bartholdi zeta.

## Exact replay

For all 1,098 labeled tournaments n=2..5, build the two-boundary Gram directly using ordered two-path endpoint groups and their orthogonal forbidden-face projections. Separately form R,D and nI+2R−RD^+R; clear denominators using lcm(1,...,n−2) and compare 104,778 edge-matrix entries. Every entry and trace identity agrees. The Paley examples n=3,7,11,19 were checked by direct cyclic triangle enumeration: q=1,2,3,5; edge counts 3,21,55,171; triangle counts 1,14,55,285; Hodge traces 6,147,660,3762. The exact predicted minima are 0,1,2,4. This is a proof for all DRT, not just a table of Paley numerical spectra.

## Cross-index

- [Order-seven Paley homology exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9): the high-degree deletion obstruction is different from the positive first Hodge block here.
- [Out-degree versus inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2): a scalar vertex score cannot replace the triangle-edge register or determine the marked inclusion map.
- [Fundamental-cycle holonomy frame](https://github.com/eliottcassidy2000/math/commit/0b02d0f81d6bc5bbfd9f44d9dceeb16be8c9b58e): explicit frame and spectral gap can price a finite log determinant, rather than assuming one equals a different zeta invariant.
- Hadamard's [Fisher block equality](https://github.com/eliottcassidy2000/each-problem/commit/a62129bf31985e9ee85dae82d1a91ae1cb0886c2) retains actual repeated incidences and gets a low-degree spectral transfer. The analogous rank-one subtraction here enforces the missing face before taking the boundary Gram.

Next: can the R eigenvalues be obtained from the DRT skew adjacency spectrum alone, or do doubly regular boards with the same adjacency spectrum have different degree-one Hodge determinants? Compare with the previously studied [vertex reduced-Laplacian Smith duality](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8), which concerns another operator. No H2 or full torsion theorem is claimed.
