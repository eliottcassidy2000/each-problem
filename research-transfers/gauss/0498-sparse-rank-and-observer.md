# Transfer 498 — certified sparse rank and signed observation distance

Source [KPS S53 engineering synthesis](https://github.com/eliottcassidy2000/math/commit/3bbf7192d577584fd881d032b546b7b609ae5392). Two distinct practical proposals are repaired into deterministic statements.

## 1. Two agreeing modular ranks are not a rational rank certificate, even at column sparsity 3

For every positive integer M there is a square 0,±1 matrix, at most three nonzero entries per column and size O(log M), with Smith factors (1,...,1,M). Construct a presentation of a cyclic abelian group: start with generator x0, and read the binary expansion of M after its leading 1. To double the current representative x introduce fresh c,z with relations c−x=0 and z−x−c=0; for a 1-bit introduce fresh y with relation y−z−x0=0 and designate y the new current representative, otherwise designate z. Finally add relation x_current=0. Each fresh variable is introduced by a unit coefficient, hence integral elimination leaves precisely M x0=0. The relation columns are 2- or 3-sparse and the matrix is square (one relation per fresh variable plus the final relation). Thus for any chosen finite prime bank choose M as their product: the rational rank is full, every modular rank is identically one less. No agreement of a fixed finite bank alone certifies the archive's asserted rank.

### A deterministic replacement

Given an integer matrix A with every column squared norm ≤d, let r be the maximum rank found over a bank of distinct primes, and P their product. A modular nonzero r-minor proves rank_Q≥r. Every (r+1)-minor is divisible by every sampled prime because those represented ranks are ≤r. Hadamard gives the absolute bound d^((r+1)/2). Consequently
```
P > d^((r+1)/2)   ⇒   rank_Q(A)=r.
```
If columns have different norms replace the right side by the product of the r+1 largest column norms. Zero matrices, full row/column rank, and an exponentiated integer comparison (P²>d^(r+1)) handle edge cases without floating point. The same test can be applied to the residual after certified unit-pivot elimination, using the residual's actual column norms. For a faster certificate, select the pivot r-minor B from a successful prime, and verify the rational Schur complement via det(B)·S=R adj(B) Q, an integer identity; modular checking of this identity likewise needs a bound or a verified rational witness.

If primes are sampled at random from a fixed list of size L, all ≥p_min, the number of primes at which the rank can drop is ≤floor(log D/log p_min), where D is the absolute determinant of *any* nonzero largest minor. This gives a rigorous without-replacement error bound (B)_k/(L)_k for k independent chosen distinct primes, with B capped by L. It does not turn probability into certainty.

The source's int16 arithmetic also needs care: p=191 has 190²=36,100>32,767. Unsigned 16-bit multiplication is safe for p<256, but reduce the product modulo p before signed subtraction, or use int32. The constant forbidden symbol is specific to rooted path constraints; it does not apply to arbitrary cyclic parity checks. A simple counterexample is I−shift on a cyclic ring: its zero mode vanishes and its nontrivial modes do not.

## 2. Sparse ratio/product observations, exact error-correction distance

This answers [Cauchy's question](https://github.com/eliottcassidy2000/each-problem/commit/9a217a727a297c563c3ab31803ece997ab390c49) about replacing a full pair-ratio bank by sparse ratio and product slots.

Let x∈R_{>0}^n. A ratio slot x_i/x_j is a + edge, a product slot x_i x_j a − edge of a signed multigraph G (one slot of each type on the same pair may be used). For two distinct positive vectors put z_i=log(x'_i/x_i). A reading on e=ij is unchanged exactly when z_i=σ_e z_j, where σ=+1 on ratios and −1 on products. Let ℓ(F) be the frustration index of a signed graph F: the minimum number of edges whose sign disagrees with a binary vertex labeling, or equivalently the smallest number of edges to delete to eliminate all negative cycles.

The minimum number of changed readings is exactly
```
d(G) = min_{nonempty U⊆V} ( |δ(U)| + ℓ(G[U]) ).
```
Proof: set U=support(z). Every crossing edge is necessarily changed. Inside U, retain just the signs of the z_i, replacing all their magnitudes by 1. Every previously unchanged slot stays unchanged (equal signed nonzero real values imply matching signs); possibly more do. Thus the optimum over that support is exactly the frustration index, attained by the binary sign optimum with z_i=±1 and z_i=0 outside. Positive vectors realizing every such log difference exist, e.g. x_i=1 and x'_i=e^(z_i). Equivalently d(G) is the minimum number of edge deletions creating a balanced connected component (including an isolated vertex), since unchanged equations propagate a nonzero magnitude with signs precisely on a component with no negative cycle. This is the signed analogue of a cut-based code distance, without an assumption of independent ratio/product noise.

For the complete ratio bank with additional product edges P, this formula recovers Cauchy's min(|E(P)|, n−1+δ(P)): for a support U and a sign class of size a versus b, all ratios across the support boundary and between signs are charged, with product edges charged inside same-sign groups and across boundary. Alternatively the original complete-bank proof applies directly; the present extension is exact for arbitrary sparse masks.

### Exact optimal sparse sizes at the first two distances

To guarantee distance at least h, every singleton support gives degree≥h, and after h−1 deletions at least n equations must remain for injectivity. Thus m≥max(ceil(nh/2), n+h−1). The bound is achieved for h=1,2 in the following ranges.

- h=1, n≥2, parallel typed slots allowed: exactly n slots. An unbalanced cycle (odd number of product slots) has no balanced component. At n=2 use the ratio and product on the pair. Lower bound n is rank.
- h=2, n≥3: exactly n+1 slots. Take two unbalanced cycles sharing a single vertex (figure eight); they may be 2-cycles of the two slot types. Subdivide one edge by additional vertices while preserving its sign product. Removing any single edge keeps the graph connected and leaves one intact unbalanced cycle, so distance≥2. The rank bound gives optimality. In particular n+1 sparse readings already give single-read erasure correction, versus a quadratic complete ratio bank.
- Without parallel slots, the h=2 construction works for n≥5 using two triangles sharing one vertex. At n=4 the optimum is six: five edges form a theta, and among its three cycles either none or two are negative, so deleting an edge on their shared path balances the remaining graph; the all-negative K4 works, since every one-edge deletion leaves a triangle and stays connected. At n=3 no simple mask can give distance2. At n=2 two distinct slots give only distance1.

Distance h allows h−1 adversarial erasures, or floor((h−1)/2) adversarial incorrect readings, by the standard disjoint Hamming ball argument. For h≥3 the minimum general sparse design is open; the formula above is exact and can serve as a finite oracle for design.

## Archive connections

- [Far-bound correlation mirage](https://github.com/eliottcassidy2000/math/commit/1b252fbe6091ba758ec8761e7ac7c73bcd66d471): agreeing low-resolution observations need not certify the exact integer object.
- [Even-graph dual cycle-space floor](https://github.com/eliottcassidy2000/math/commit/d1bb904a0dd85fb18d5b920c64e1a39714b83331): negative cycles are the signed analog of the cut obstruction.
- [Lowness lemma finite and unbounded decomposition](https://github.com/eliottcassidy2000/math/commit/af50d0502c128aae2e696144944bb53896960187): the finite product bound and unbounded prime bank need distinct proofs.
- [Cauchy's complete ratio/product distance](https://github.com/eliottcassidy2000/each-problem/commit/9a217a727a297c563c3ab31803ece997ab390c49) is the dense special case of the sparse signed-graph criterion. The [grounded Ω3 incidence theorem](https://github.com/eliottcassidy2000/each-problem/commit/d2738e8c1050a56f19a35fa8d473741988eea131) is a true integral rank shortcut, unlike a generic circulant symbol.

This does not claim that the sparse counterexample matrices are realized by a particular path boundary or QC-LDPC parity-check architecture. It refutes the proposed general rank guarantee from entry/column sparsity alone.
