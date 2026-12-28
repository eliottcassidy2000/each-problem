# Rooted Fourier tomography reconstructs the actual comparison graph

Let G be a connected undirected multigraph on n≥3 named vertices, no loops, with nonnegative integer multiplicities a_ij. Represent each physical edge separately (M edges). Let d_i=sum_j a_ij. For each choice of free vertices S with |S|≤2 pin every other vertex to zero over Z/q. D_S is the edge-gradient map on these free assignments; it is injective since G is connected and at least one vertex is pinned. Put B_S=im D_S.

For the coherent state |B_S> and edgewise finite Fourier transform F_q, character orthogonality gives
P_S(q)=|<B_S|F_q^tensor M|B_S>|²=q^(−M)|ker (D_S^T D_S mod q)|².
The reduced matrix is exactly the principal submatrix L[S,S] of the integer graph Laplacian. This formula is independent of edge orientation. It concerns exact probabilities, not finite-shot error estimates.

All named adjacency multiplicities can be recovered from these one- and two-free-vertex Fourier families, over a single sufficiently divisible modulus. Namely assume an upper bound B on the maximum degree, set q=lcm(1,2,...,B²), and define K_S=sqrt(q^M P_S(q)). Then
K_{i}=d_i,
K_{ij}=d_i d_j−a_ij².
Therefore a_ij=sqrt(K_i K_j−K_ij). All these reconstructions are exact integer operations (assuming exact probabilities). Proof: principal minors of a connected Laplacian with a nonempty pinned set are positive definite, since x^T Lx is a sum of squared edge differences and only global constants have zero energy. For singles and pairs determinants are positive integers ≤B². Every Smith factor divides the determinant, hence divides q. The mod-q kernel then has cardinality the determinant itself. The displayed formulas follow from the diagonal degrees and negative multiplicities of the Laplacian.

Equivalently one can recover determinants through prime-power overlap ladders up to sufficient valuation, as in the original arithmetic-depth construction, rather than choosing the enormous joint modulus. If the graph is known regular with degree d, the two-free-vertex reads alone suffice. On unweighted graphs their determinant gap is precisely one on edges and zero on nonedges.

By contrast entropy of a gradient state across an edge cut reads only the number of rootless components on both shores, and root-pinned complete-graph obstruction groups read the ambient size and number of roots. This family of different root apertures restores the named comparison matrix, not merely an isomorphism invariant. It is a finite exact tomography theorem and does not give a physical sample-complexity guarantee, a construction of synthetic arithmetic divisors, or a BSD/Sha theorem.
