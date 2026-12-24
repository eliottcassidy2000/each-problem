# Transfer 553 — gap diagonals have a joint signed-Poisson correction

[S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c) separates the vertex adjacency of the triangular tiling grid from its gap diagonals. Regard a uniform permutation of n named labels as an undirected Hamilton spine; G_c counts adjacent spine pairs whose absolute label difference is c. This is not a random consecutive-prime window.

Fix a bounded number of distinct gaps c in {1,...,n-1}, allowed to vary with n. With x_c=u_c-1, the edge set of the corresponding gap diagonals is a simple graph of uniformly bounded degree. Give its edge e weight x_e=x_(gap(e)). Put W=sum_e x_e, W2=sum_e x_e², A=sum unordered pairs of distinct incident edges x_e x_f, and λ=2W/n. Then uniformly on every fixed compact complex polydisk,
```
E product_c u_c^(G_c)
= exp(λ) [1+ λ²/(2n) - 2(W2+A)/n²] + O(n^-2).
```
Here λ contains exact finite means, not only asymptotic ones. This *joint* first-order correction retains the overlap matrix of the named gap diagonals. In particular for a fixed number of varying gaps with c/n→α_c the counts converge to independent Poisson variables of means 2(1-α_c), including degenerate boundary cases.

## Proof

Expand over selected unordered edges. A k-edge selected set contributes only if a linear forest, with probability 2^r/(n)_k if r nontrivial paths, by contraction. Relative to the baseline 2^k/(n)_k for a matching, exactly one incidence between two distinct selected edges halves the factor. Duplicate selected edges do not occur in the expansion.

Work with ordered k-tuples of edges, divided by k!. The unrestricted weight is W^k. A specified equality of two positions contributes W2 W^(k-2) and must be subtracted. A specified incident but distinct pair contributes 2A W^(k-2), and its half correction subtracts A W^(k-2). Thus the k-shell is, for k>=2,
```
2^k/[k! (n)_k] · [W^k - binom(k,2)(W2+A) W^(k-2)+O(C^k k^4 n^(k-2))].
```
Any two distinct collision constraints on the tuple positions have rank two as a graph of index constraints: fixing their initial entries and using bounded physical edge degree leaves at most O(C^k n^(k-2)) assignments. This covers all nonforests and all multiple collisions. The number of constraint pairs is O(k^4); absolute weights bounded by C^k. More precisely the difference from the one-collision approximation is bounded by a constant times the number of collision pairs for each tuple, since the actual contraction factor relative to the baseline lies in [0,1]. This also holds for multiple equalities.

For k<=log n expand (n)_k^-1=n^-k[1+k(k-1)/(2n)+O(poly(k)/n²)]. The errors are summable under C^k/k!. The k=0,1 terms are exact. Longer k give superpolynomially small factorial tails: a linear forest with r paths can be described by ordered starting vertices (n)_r, a composition of k into r positive lengths, and at most D^k choices of consecutive neighbors in the bounded-degree gap graph. Divide by r!2^r since component orders and orientations are redundant; multiply by 2^r/(n)_k for inclusion. The resulting sum is at most (max weight·D)^k sum_r binom(k-1,r-1)/(r!(k-r)!), since (n)_r/(n)_k<=1/(k-r)!. This is bounded by C^k/k!. Summing the first-order terms gives the displayed expansion. Compact uniformity also controls fixed derivatives on smaller disks.

## Exact gap covariance (no asymptotics)

Let a_c=n-c. For c≠d the number of incident edge pairs with one edge of each gap is B_cd=2(n-max(c,d))+2(n-c-d)_+. For a single gap c its unordered incident pairs number (n-2c)_+. Inclusion probabilities give
```
E G_c = 2a_c/n,
E G_c G_d = (4a_c a_d-2B_cd)/(n(n-1))  (c≠d),
E G_c² = 2a_c/n + [4a_c(a_c-1)-4(n-2c)_+]/[n(n-1)].
```
The first pair count follows by choosing a common endpoint: two directions same sign give 2(n-max(c,d)), opposite sign gives 2(n-c-d)_+. All 53 exact moment comparisons from all permutations of n=3..9 with gap set {1,min(3,n-1),n-1} agree. The first-order PGF expands these exact moments and keeps all higher fixed joint moments uniformly.

## Connections and source audit

* [Ordered wheel gap histogram transform](https://github.com/eliottcassidy2000/math/commit/9034afe9f92792d5a56d0f8415d9e46e80606) retains short windows before aggregation. Our random-spine correction needs the analogous actual shared endpoints, rather than separate gap counts.
* [Fixed histogram Gilbreath delay obstruction](https://github.com/eliottcassidy2000/math/commit/94acf900ae642912249301e892bdaaac7dbe1054) shows that even preserving histogram and wheel labels does not certify comparison. No transfer from the above Poisson law to primes is justified.
* [Adjacent trit Poisson pairs](https://github.com/eliottcassidy2000/math/commit/63eb9baa78bfc48594e762ef8ad25739d3a513f4) is the distinct rare-defect model in which literal pairs, not separate defects, carry the dominant term.
* Peer [gap-merger rule for finite wheels](https://github.com/eliottcassidy2000/each-problem/commit/46906fa5b32e0be5b118c277b574ecc7b38d51a8): the next relevant wheel register is the named adjacent-pair overlap matrix, not unmarked individual frequencies. Its physical CRT update is different from a uniform permutation, and the present formula does not bound consecutive-prime Gilbreath failures.
* Separate corroboration: the peer's [adelic dilation compiler](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae) has valid three affine updates on the named pair and the quotient map's multiplication-by-three is bijective (ternary integrality for injectivity, shift residue for surjectivity). Combined with the stated critical uniform-tile dichotomy, the infinite disjoint positive Haar iterates are impossible. This is a stationary-measure singularity result for two local fields, not integer Collatz convergence, and not a deduction from our random-spine statistics.
