# Keep the missing vertices named: exact harmonic fan quotient

Use the [five-site founder and its relabelings](https://github.com/eliottcassidy2000/each-problem/commit/782f1faef05066a8d0e6b03c63864faf6ca543ea), as in the [rational span theorem](https://github.com/eliottcassidy2000/each-problem/commit/70bf8ccef220ffb7a21bffe3985503187831c15a). In the integral circulation lattice Λ of K_n, take the generators z_abv=sum_{c outside {a,b,v}} b_abc, allowing the deleted v to lie in a named set S of size k. On K_n-v they are the edge projections cleared by N=n-1. Write L_S for this particular founder bank. Then for n>=5:
- k=1: Λ/L_S = Z^(n-2) ⊕ (Z/N)^binom(n-3,2).
- k=2: Λ/L_S = Z ⊕ (Z/N)^binom(n-3,2).
- k>=3: Λ/L_S = (Z/N)^binom(max(N-k,0),2) ⊕ Z/gcd(2,N).

Here direct sums denote abstract groups; the two torsion orders need not be coprime. Three named missing vertices suffice for rational span, but n-2 are necessary and sufficient to reach the all-deletions integral lattice using this founder family alone. This does not determine the named-deletion ranks of all possible harmonic lifts or the residual lattices.

## Proof

For k<=n-1 choose root t outside S. Keep coordinates on the edges not incident to t. These are integral coordinates for circulations, since the discarded star is uniquely filled by zero divergence. Orient relations using E_xy=-E_yx, and let g_x=sum_{y!=x} E_xy in the nonroot graph, on N vertices. In a v-card the fan of edge x→t restricts (up to sign) to g_x-E_xv. A fan of a nonroot edge x→y is N E_xy plus a difference of these card gradients. Therefore the card generates exactly the multiples N E_xy on surviving edges and the gradients g_x-E_xv for x!=v. A single card leaves n-2 free omitted-star directions. Its cut lattice in the remaining coordinates is primitive of rank n-3 by a tree incidence minor, leaving binom(n-3,2) torsion coordinates.

With two v's, only their mutual edge is never present. Write X for the n-3 other nonroot vertices. For each x in X the gradient on each card eliminates the edge from x to the other marked vertex, with coefficient one. The gradient at that vertex is redundant by conservation. This leaves exactly the edges on X modulo N, and the free mutual edge.

For k>=3 every edge is present in at least one card. Work over Z before imposing all N E_xy=0. Let X be the q=N-k unmarked nonroot vertices. Taking differences of gradients for v,w in S identifies E_xv=E_xw whenever x is neither. For x in X call the common value z_x. The edges internal to S become one generator T with 2T=0: each x in S has a common outgoing value to the other marked vertices, and these values are negatives of one another; a triple forces the 2-relation. After these identifications the remaining gradients are
```
d_x + (k-1) z_x = 0   (x in X, d_x = sum over edges x→y in X)
sum_x z_x = (k-2) T.
```
If q>=1, solve q-1 of the d_x using a spanning star in X (unit minor), then eliminate the last z using the last display. The omitted d-equation is redundant: it reduces to (k-1)(k-2)T=0. This leaves binom(q,2) free coordinates and the generator of order two before imposing N. If q=0 the only extra relation is (k-2)T=0 and imposing N=k gives the same stated group. If k=n, the k=n-1 bank already has the claimed quotient; when N is even each fan has even edge-sum because n-3 is even, so the final card cannot reduce it. When N is odd the bank was already full.

Direct modular ranks were compared to this formula in 280 cases (5<=n<=11, all nonempty S sizes, primes 2,3,5,7,11), without discrepancies. The Smith statement itself is integral by the unit eliminations above.

The useful distinction is the [atlas's named quotient mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md): an apparently tiny unmarked parity quotient conceals a growing named torsion block. This complements the [rank-critical singleton protection](https://github.com/eliottcassidy2000/each-problem/commit/87fb667c2e175eab226205739c9602193923710a), which tracks actual distinguished columns.
