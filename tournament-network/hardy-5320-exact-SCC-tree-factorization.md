# S265 rotation 94: exact spanning-tree factorization across all SCC seams

Source [S265 network](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/geometry/PROOF.md), [S265 SCC shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/shadows/PROOF.md). Inherited W summed over actual Hamilton paths; normalized graph W/H has component-internal Laplacians L_i and rank-one connectors q_i p_(i+1)^T, where p_i,q_i are start/end probability vectors of strong component C_i. All sums of p,q equal1.

## Exact factor product (proved)
For ordinal chain of k>=2 SCCs,
tau(W/H)=F_out(C1) * prod_{i=2..k−1} F_both(C_i) * F_in(C_k),
where
F_out=det(L+diag(q)),
F_in=det(L+diag(p)),
F_both=det(L+diag(p)−p p^T+diag(q)).
For k1 use tau(L) alone. All determinants in normalized conductance coordinates, so tau(W)=H^(n−1) times this product.

Proof: take a cofactor by deleting a vertex in final SCC. The first block A=L1+diag(q1) is nonsingular (internal connected, q sum1), A1=q1, so q1^T A^-1 q1=1. Block Gaussian elimination across cross term −q1 p2^T subtracts exactly p2 p2^T from next diagonal block, retaining its physical diag(p2) from the connector. Repeat: every interior block A=L+diag(p)−p p^T+diag(q) is positive definite (first two terms form connected graph Laplacian plus nonnegative complete-graph Laplacian; nonzero diag(q)); row-sum again q. Final cofactor is that of L+diag(p)−p p^T. Its tree count equals det(L+diag(p)): append a hub connected to each vertex with weight p_i. Delete hub for cofactor det(L+diag(p)); alternatively delete an original vertex then Schur-eliminate hub of degree1, giving the asserted cofactor. This proves the formula even when first or last component singleton. No gap between SCCs is required.

## Chiral invariance and physical losses
Interior F_both is symmetric under p↔q, despite its asymmetric elimination expression. Let Z=L+diag(p+q). Z1=p+q; by determinant lemma, the two versions differ by det(Z) times q^T Z^-1 q−p^T Z^-1 p which equals (q−p)^T1=0. Thus the normalized tree count is invariant under arbitrary permutations and *independent converses* of interior strong components, with fixed two end components. Singleton contributes factor1, so arbitrary insertion/deletion of interior singleton padding is neutral (unless changing which core is an endpoint). Isolated root-free component orientations may still be distinguishable by full W and directed endpoint reads; this is a scalar shadow invariance.

## Further quantitative strengthening with Hamilton cycles
For H Hamilton paths and c directed Hamilton cycles modulo rotation, the H paths decompose into c groups of n closing paths and H−nc individual nonclosing paths. Each cyclic group contributes (n−1) times its unit cycle Laplacian. For positive definite cofactors, det^(1/(n−1)) is superadditive: normalize each matrix by its determinant root, use logdet concavity with weights proportional to these roots, then rescale. Applying the tree count n for a cycle, 1 for a path, gives
tau(W)^(1/(n−1)) >= H−nc+c(n−1)n^(1/(n−1)).
For n>=3 and c>0 strictly stronger than H because (n−1)n^(1/(n−1))>n. Likewise the spectral lower bound improves by adding (n−1) times the cycle spectral gap instead of n path gaps. No claim that all lower bounds attained.

## Controls
80 literal ordinal words length1..3 on singleton, C3, diamond (2,12,9,1), and five-vertex H9 (20,1,2,7,14), n<=13; exact path enumeration and Bareiss determinant, cross-multiply denominators H_i^(2*block size) to verify factorization. Additional 1226 labelled n2..5 exhaustive and 128 LCG n6 controls for cycle-group inequality, integer tau and float check tolerance1e-7 (analytic proof independent). Among these 656 had c>0.
S257 seam matching Laplacian sector, S260 multiplicative Q2 and S264 shared-root matrix compose distinct operations; this is the exact rank-one electrical Schur alternative. Shannon's S152 rank hierarchy and Kaczynski S189 marked tomography distinguish the first-moment tree scalar from sufficient named reconstruction. S266 resistance resolved padding is a different invariant; tree factorization does not require separator singletons. No Collatz or Chan–Pak closure.
