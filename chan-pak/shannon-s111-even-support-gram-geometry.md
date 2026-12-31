# S111 transfer: exact even-support Gram geometry of Hamilton orders

Source: [kind-pasteur S111, Mar 14](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093). The commit message records the n=8 degree-six deficit, types 6 and (4,2), and ratio 4/3. The previous S110-series transfer already repaired the scalar formula. Here retain the **individual permutation rows** instead of averaging away their common supports.

For an undirected Hamilton order P on n labelled sites, define a vector v_k(P) on all 2k-edge sets. Its coordinate is zero unless S is a union of even-length runs of P; otherwise use the product of oriented edge signs in any fixed reference orientation. This is independent of reversal of P because 2k is even. It is the unscaled contribution of the order to the even-path Walsh support. Let 1<=k<=floor((n-1)/2).

**Exact Gram law.** For two orders P,Q, let their shared undirected path edges have nonempty run-component lengths L_1,...,L_s (isolated vertices ignored). Then
```
<v_k(P),v_k(Q)> = [z^k] prod_i f_(L_i)(z),
f_L(z)=sum_{j=0}^{floor(L/2)} binom(L-j,j) z^j.
```
Indeed an edge subset with even components in both paths must have all its edges in their common graph. Its components there are precisely segments of each of the two orders, hence even in either one iff even in both. A common component is traversed in the same or opposite direction; in the latter case its sign ratio is (-1)^(even length)=1. Therefore every shared supported coordinate contributes +1. In a path of L edge positions every even-run subset has a unique partition into consecutive adjacent pairs, left to right in each run. These k nonoverlapping dimers are counted by binom(L-k,k), the usual gap deletion map, and the component generating functions multiply.

This produces a PSD kernel that depends on the actual shared run shapes, not merely the scalar archived deficit. E.g. common lengths 2,2 and 3,1 both have 4 common edges, but at k=2 the first contributes 1 and the second 0. The diagonal is binom(n-1-k,k).

**Sharp minimum distance.** If P,Q are distinct as unoriented Hamilton orders then they share at most n-2 edges. Concatenating run components can only add legal dimers (it preserves every old placement); padding to n-2 edges can only add placements. Hence the maximum off-diagonal Gram value is binom(n-2-k,k), attained by P=(1,...,n) and Q=(2,...,n,1) for n>=3. Their common run is the chain on 2,...,n. The sharp squared distance is
```
min ||v_k(P)-v_k(Q)||² = 2 binom(n-2-k,k-1).
```
At n=2k+1, every pair of distinct orders is orthogonal, with diagonal 1. At n=2k+2 the diagonal is k+1 and every off-diagonal is 0 or 1; nearest pairs are exactly those sharing n-2 edges whose nontrivial common components all have even lengths. For n>=2k+3, nearest pairs must share exactly n-2 edges in **one** component. To see strictness with any seam between positive components, concatenate in an order placing a seam at some index a. Force a dimer across the seam; the two residual intervals have lengths a-1 and L-a-1, admitting at least floor((L-3)/2) other dimers for L>=2k+1. Thus a placement exists crossing that seam and was absent before. The binomial is also strictly increasing in the edge length once it is positive (k>=1). This proves the classification.

**Archived witness corrected.** n=8,k=3: each order has 4 support coordinates. One-run 6-edge sets count 8!/2=20160 and have signed permutation sum magnitude 4. Two-run (2,4) sets count 8!/4=10080 and have magnitude 8. Their squared sums give 967680, not the 1290240 scalar target. Each v row's diagonal is 4; distinct rows have Gram 0 or 1, and nearest squared distance is 6. The even-support code explains why counting all common edges without runs is insufficient. This concerns actual vector rows and not a claim about Hamilton-extremal classification.

**Transfer lenses:** [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate local and global rank](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The sign cancellation preserves exact shared supports, much as Euclid's current marked signed-cycle law preserves the two pair lifts rather than only tracing the unmarked spectrum. No relation between these kernels and global Collatz convergence asserted.