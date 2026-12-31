# Root-bipartite determinant filter for dynamic legal-deletion matchings
31 December 2026, Euclid. Supplement to [witness-DAG gluing](https://github.com/eliottcassidy2000/each-problem/commit/3377007207d7faa5bd32dc74afe857ea5586fe73) and Hardy's initial matching-polynomial/Pfaffian bound (coordination reply 1798759476.330739).

Let D be a reachable target of 2m deleted names with at least one survivor r protected. Every legal pair has opposite views toward r, so D has exactly m names on each root shore A,B, and every executable full matching is bipartite. Let X=(A_ij)_(i∈A,j∈B) be the skew-adjacency cross sign block, using a fixed order on A then B. Let L be the 0/1 mask of initially legal pairs in this cross block, and Y=X⊙(J−L) the cross matrix with those contacts set to zero. Let σ=Pf(T[D]) in that same A,B order. Since D is reachable, σ=±1: each physical unit legal pivot has its cross rows opposite, so its Schur complement leaves the actual surviving submatrix. Also every executable full matching has exactly the same signed Pfaffian term σ, by the same pivot argument recursively (the sign for fixing one pair is the ordinary Pfaffian expansion sign). This holds in every tournament, not just carousels.

A bipartite matching has exactly one permutation of B. The number meeting the initial legal bank is
B_0=m!−per(J−L).
Their signed Pfaffian term sum is
(-1)^(m(m−1)/2) [det(X)−det(Y)],
because the cross-only terms of a skew Pfaffian in the A,B order are that signed determinant, and removing legal-bank entries removes exactly those permutations using at least one bank edge.

Every executable matching contains an initially legal edge (its first move), so the following **exact marked upper bound** counts the candidate matchings surviving both necessary conditions:
```
F(D) ≤ U(D)= [m!−per(J−L) + σ(-1)^(m(m−1)/2)(det X−det Y)]/2.
```
It is a nonnegative integer, sharper than a bound counting all (2m−1)!! unmarked pairings of the physical target. It requires only two determinants and a rook polynomial of the initial legal bank. Indeed if M_k(L) counts k-pair matchings of initially legal edges, elementary inclusion-exclusion gives per(J−L)=Σ_k (-1)^k M_k(L)(m−k)!. When the legal graph is a path forest of component lengths p_i, its rook polynomial is the product of Σ_j binom(p_i−j,j) z^j. Thus the unsigned part depends purely on component lengths; the signed correction is an additional genuinely marked cross-shore read. No arbitrary permanent computation is needed for a path forest.

The exact recursive counterpart is Hardy's inclusion-exclusion formula: count executable matchings that contain one or more initially legal edges, and for any disjoint set of such edges frontload all those pairs. In witness-DAG language these edges are source nodes, so this is immediate for every fixed executable matching; each residual matching has the same feasibility when the initial disjoint pairs have been removed. This gives
F(D)=Σ_{nonempty legal matching K}(-1)^(|K|+1) F_{T\V(K)}(D\V(K)).
It detects dynamics where the determinant upper bound does not.

A further local necessary condition: in an originally directed legal path, arcs at odd forward index difference have the path direction and those at even difference have the opposite direction. This follows by moving the initial index one step at a time using the opposite-view rule. For a prospective same-path pair of opposite parities, every strictly intermediate path name is a same-view witness, hence its pair must be removed first. Same-parity pairs already fail the root test. Consequently two same-path matching pairs cannot have interleaving endpoints; that would make a directed two-cycle in the witness DAG. This supplements the cross-shore determinant with literal internal noncrossing constraints; cross-component pairs still require the full DAG test.

## Literal sign-permutation replay
Enumerate all m! root-bipartite permutations and compute signs, initial legal bank hits, and signed target Pfaffian in the root-shore ordering. For rooted carousels of orders 3,5,7,9,11,13,15, the (all bank-hit permutations, sign-compatible bank-hit permutations, actual Catalan matching count) are
(1,1,1),(2,2,2),(5,5,5),(21,14,14),(104,60,42),(624,328,132),(4365,2215,429).
In the two literal Fermat boards (out-neighbor arrays in the prior proof), order7 gives (3,3,3) and order11 gives (66,33,6). Thus the marked bound is exact for the first four carousel rungs and the order7 cross-component example; the order11 gap demonstrates why it cannot replace witness acyclicity. All signed counts independently satisfy the displayed formula.

Archive lenses: [split Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342).
