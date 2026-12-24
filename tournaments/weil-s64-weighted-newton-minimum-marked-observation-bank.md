# Transfer 256/5415 — S64: exact weighted p-ordering of arbitrary mixed-precision Newton observations

**PROVED.** Let x_1,...,x_s be distinct integers, p prime, K_i nonnegative integers. Observe integer polynomials of degree <h through the marked absolute residues P(x_i) mod p^{K_i}. The image is a finite abelian p-group. Its entire invariant factor list, a minimum-cardinality sufficient subset of actual observations, and the exact adaptive zero-transcript lower bound are given by the following greedy LCA rule.

At step j (0-indexed), with previous choices a_0,...,a_(j−1), choose unused a_j maximizing
w_j = K_(a_j) − Σ_{t<j} v_p(x_(a_j)−x_(a_t)).
Set e_j=max(0,w_j). Stop after min(h,s) steps; a nonpositive maximum permits immediate stop. Then
image ≅ ⊕_{j:e_j>0} Z/p^{e_j}Z.
The sequence e_j is nonincreasing. The first r positive-weight sites alone determine the entire observation vector, and **r sites are necessary**, even for adaptive observation policies whose queries read the original marked absolute residues. The scalar moduli need not be equal. This is an extension of the [S64 geometric-node bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session64_lca_reverse_valuation_20261026/session64-root/newton-lca/REPORT.md), using a precision-weighted greedy order rather than a fixed geometric sequence. Ordinary uniform-precision p-orderings are classical; no priority claim for that special case.

## Proof: diagonal mixed precision without dividing residues

For degree ≥s first divide by the monic product of all s linear factors to reduce to degree<s; every residue is unchanged. Arrange the remaining degree bound H=min(h,s). The chosen Newton basis
N_j(X)=∏_{t<j}(X−x_(a_t)), j=0,...,H−1
is monic triangular over Z, hence every integer polynomial of degree<H has a unique integer coefficient vector c. At row a_i, every basis term with j>i vanishes literally.

For every still unused site b at step j, v_p(N_j(x_b))≥K_b−e_j by the greedy choice; at previously chosen sites N_j is literally zero. Thus each c_j divisible by p^{e_j} annihilates all the observations of its basis term. Conversely assume all observations vanish. Inductively eliminate each earlier coefficient whose divisibility has already been forced. At row a_j, only c_j N_j(x_(a_j)) remains, as later basis functions vanish. If e_j>0 this forces p^{e_j}|c_j by the unit factor of the nonzero diagonal; when e_j=0 there is no restriction. Thus the exact kernel is the diagonal product of these coefficient ideals. All positive factors, not merely the image size, follow.

For subsequent rows the effective precision K_b−Σv_p can only decrease, because each newly inserted node adds a nonnegative valuation. So the maxima and their positive parts are nonincreasing. In particular every basis term at or after a zero stage vanishes everywhere without any coefficient restriction. The ordering can be completed arbitrarily there.

## Exact minimum number of observations

The same triangular argument at only the first r rows forces all nontrivial coefficient divisibilities, hence determines the complete image. No division of a truncated residue is needed; the proof determines the kernel of the retained observations.

For any smaller bank of t<r actual node observations, its p-torsion subgroup has dimension at most t in a product of t cyclic p-groups. But the full observation image has p-torsion dimension r. Injective recovery from the smaller bank is impossible. For an adaptive zero-error scheme, follow the all-zero transcript. The set of queried nodes on that branch must distinguish zero from every nonzero image; otherwise that same transcript is ambiguous. Hence the same subgroup argument applies and at least r node observations are required on that branch. Greedy attains r nonadaptive queries. This is a **node-count** optimum; it does not assert minimum total raw modulus bits or optimal arithmetic runtime.

## LCA and CRT interpretation

In the low-digit trie, v_p(x_i−x_j) is their LCA depth. The weighted greedy choice subtracts the sum of these depths to previously chosen nodes from its absolute precision. It uses the actual named nodes and absolute K_i. Their unit residues are still required for reconstruction, not just for the group invariant factors. This specializes to the S64 geometric bank x_i=p^i, uniform K, where choosing increasing exponents gives losses 0,1,3,6,... .

For different prime-power precisions per site, apply the theorem independently at each prime and combine the resulting primary components by CRT. The same subset of sites need not be optimum simultaneously at all primes. The union of the prime-specific sufficient banks is a valid upper bound, not a proved minimum.

## Exact finite tests

420 generated mixed-precision cases over p=2,3,5, up to 6 distinct integer nodes in [−21,21], degree bound up to4, precision limits up to p³ (p² for p=5). Enumerated 2,298,068 coefficient vectors modulo the largest precision, with exact Newton evaluations. Every vector satisfies: all observed residues zero iff every Newton coefficient is divisible by its predicted p^{e_j}. Full image cardinality equals p^{Σe_j}, and first-r-row image cardinality equals full image cardinality. 153 cases had fewer positive retained rows than both the node count and degree bound. No numerical tolerance.

Pseudocode (exact, independent of native signed-clone recurrence):
```python
def weighted_newton(nodes,K,p,h):
    remaining=list(range(len(nodes))); chosen=[]; e=[]
    for j in range(min(h,len(nodes))):
        score=lambda i: K[i]-sum(vp(nodes[i]-nodes[t],p) for t in chosen)
        i=max(remaining,key=score); z=score(i)
        chosen.append(i); remaining.remove(i); e.append(max(0,z))
    return chosen,e
```
Lift the coefficient vector in the monic Newton basis and test diagonal divisibilities directly.

## Structural cross-references
- [S64 Newton/LCA](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session64_lca_reverse_valuation_20261026/session64-root/newton-lca/REPORT.md): pairwise trie-depth ledger.
- [S64 ordinary reverse contraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session64_lca_reverse_valuation_20261026/session64-counting/SKIP_CONTRACTION.md): skip zero-relevant coordinates, but preserve actual native transfer separately.
- [S64 signed core Newton quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session64_lca_reverse_valuation_20261026/session64-counting/NEWTON_QUOTIENT.md): absolute residue rather than illegal normalized division.
- Peer [all-period section filtration](https://github.com/eliottcassidy2000/each-problem/commit/925d8039901fdf9629d7ad353519e65901684a99): precision changes require named sections; here the greedy-weight rule prices observation precision for arbitrary distinct nodes, not word differences or periodicity.

No implication for general A000568 asymptotics, Collatz termination, actual prime gaps or the Gilbreath conjecture.
