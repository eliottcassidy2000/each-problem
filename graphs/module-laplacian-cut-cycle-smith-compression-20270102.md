# Integral cut-cycle compression for graphs with clique or independent modules

Chronological transfer 2559: [actual S38](https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6) proposes a cut-plus-cycle splitting. Over F2 it fails in even order already for a complete graph; even-degree cycle spaces and reversal-parity even graphs are different notions. Our [binary multipartite bicycle law](https://github.com/eliottcassidy2000/each-problem/commit/3175d5c4a259c786ea0de7071f703af6e1a61de6) addressed that special case. The following integral module compression preserves the actual prime-power defect, not just its field dimension, and works for arbitrary marked base graphs.

## 1. Exact integral small matrix

Let G be a connected simple base on k>=2 vertices, with adjacency A_ij. Replace vertex i by a block of s_i>=1 vertices, either an independent set (epsilon_i=0) or a clique (epsilon_i=1); between adjacent base blocks include all edges, otherwise none. Put d_i=sum_j A_ij s_j, D_i=d_i+epsilon_i s_i. Let J be the set of blocks with s_i>=2, t=|J|. Form the (k+t)-square marked matrix

R = [ diag(D_i : i in J)    0
      -Astar_{[:,J]}         Q ],

where Astar_ij=A_ij+epsilon_i delta_ij, and Q_ij=d_i delta_ij-A_ij s_j.

**Theorem.** The full graph Laplacian is integrally equivalent (unimodular row and column operations) to
diag( D_i repeated max(s_i-2,0), i=1,...,k ) direct sum R.
Hence its cokernel is the direct sum of those explicit cyclic groups and coker R. Since the blowup is connected, coker R has one free line; all other cyclic groups are finite. The residual matrix never exceeds 2k by 2k, independent of clone heights. This is an exact presentation, not an assertion that the listed cyclic numbers are already in divisibility-ordered Smith form.

Proof: in block i set x_(i,0)=y_i, x_(i,j)=y_i+z_(i,j) for j>=1, an integral unimodular change. Subtract the zeroth Laplacian row of each block from its other rows; each difference row becomes D_i z_(i,j). The remaining root row equals
sum_h Q_ih y_h - sum_h Astar_ih sum_{j>=1} z_(h,j).
For a nonsingleton block, replace the difference coordinates by Z_i=sum_j z_(i,j) together with any s_i-2 of the original differences. This is unimodular (the omitted difference is Z_i minus the others). Apply the inverse row change to the block of difference equations D_i z=0, giving D_i times each new coordinate. The root rows see only Z_i, so the other s_i-2 coordinates split off as scalar diagonals. The residual is exactly R.

## 2. Actual cut/intersection modulo p^e

Orient the underlying graph edges arbitrarily and let B be the signed incidence matrix. Over Z/p^e, cuts are im B^T and cycles ker B. The kernel of B^T consists exactly of constant vertex potentials because the graph is connected. Thus the intersection is the group ker L / constants, L=BB^T. With any one vertex fixed to zero this is the kernel of the reduced Laplacian; the omitted row follows from the zero row sum. If the integral torsion group of coker L has cyclic factors a_j, then the intersection has cardinality p^{sum_j min(e,v_p(a_j))} and group factors Z/p^{min(e,v_p(a_j))}. Our compression determines all these lifetimes, even when their field ranks coincide. In particular if k fixed, all prime-power behavior comes from named scalar D_i's and the small marked residual R, rather than the full expanded Laplacian.

Example (independent blocks): K_(2,2) and K_(1,1,2) have the same bicycle dimension one over F2. With root potential fixed, their modulo 2^e intersection sizes for e=1,2,3,4 are respectively (2,4,4,4) and (2,4,8,8). Thus the binary defect alone misses a full extra lifting layer. These sizes were independently enumerated directly.

## 3. Complete multipartite all-characteristic formula

Let every epsilon_i=0 and G=K_k, put n=sum s_i. Over F_p write I={i:s_i=n mod p}, O={i:s_i!=0 mod p}, k=#parts. The bicycle dimension beta=nullity(L)-1 is

* if p does not divide n, beta=sum_{i in I}(s_i-1);
* if p divides n and O is nonempty, beta=|O|-2+sum_{i not in O}(s_i-1);
* if p divides every s_i, beta=n-k-1+1_{k=1 mod p}.

Proof: set S_i=sum over block i of x_v and S=sum S_i. Each row is (n-s_i)x_v+S_i-S=0. If n!=0, nonsingular blocks have constant value S/n; singular blocks impose S_i=S and leave s_i-1 free coordinates, and the global sum condition is automatic (their sizes equal n in the field). There is one free S. If n=0, any block with s_i!=0 is constant and forces S=0. The nonzero-sized residue blocks have one parameter each with the single weighted sum relation, and singular blocks have zero sum. If every s_i=0 in the field, each S_i=S and S=kS, giving the final indicator. Quotient the global constant line in each case.

The complete graph K_n is s_i=1 for all i, so the cut-cycle direct decomposition holds over F_p iff p does not divide n. If p|n, the intersection has dimension n-2 (exception n=2: dimension zero); over a prime-power ring the actual lifetime is controlled by v_p(n), not merely parity. This corrects the source's unconditional splitting. The full edge module still has a noncanonical complementary splitting from a spanning-tree gauge, which is different from the orthogonal cut-cycle pair.

## Replay

For all 668 multipartite integer partitions of n=2,...,15, and 1000 generated connected mixed-clique/independent blowups (base k=2,...,6; each s=1,...,4; random base extra edges appended to a spanning tree), I compared the kernel exponents of the full L and the compressed R plus scalar factors over p=2,3,5,7 and e=1,2,3. A total 20,016 exact modular elimination comparisons agreed. For the multipartite banks the e=1 results also agreed with the closed field formula. The elementary modular elimination repeatedly chooses a nonzero entry of minimal p-valuation, swaps it to the pivot, multiplies by the inverse of its unit part to produce p^v, then clears the pivot row and column using divisibility by p^v. Add v to the kernel exponent for that pivot; a remaining zero square contributes e per coordinate. This computes the actual ring kernel size, not a field rank at higher precision.

The cycle half is not a general Hamilton-path statistic by itself: [the exact switching Walsh expansion](https://github.com/eliottcassidy2000/math/commit/d5dbf05fd2d3d6592c09d3072971293c743aea09) preserves the switching-orbit mean but has nonconstant higher boundary modes and explicit same-score collisions. The present result concerns literal undirected incidences of named blocks, not a tournament isomorphism invariant or a proof of Chan–Pak/LRC.
