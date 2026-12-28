# Exact Walsh shadow classification and exponential hidden parity

Chronological transfer 971: [opus 2026-03-21 S102](https://github.com/eliottcassidy2000/math/commit/5418b063bb3c49344a7c4e0785396959cf72bb00) proposes a universal conditional-variance bound for complete pairwise systems. The preceding [quadratic Hamilton shadow](https://github.com/eliottcassidy2000/each-problem/commit/60650d5ae2e94b23c063830674a5237a231eae3f) is observable-specific. Here is an all-order quantitative obstruction, even with the complete named score vector.

## Theorem

Let T be a uniform labeled tournament on n>=3 vertices, with independent signs X_e in {+1,-1} relative to a fixed reference orientation. For F subset of the edges of K_n write W_F=prod_{e in F} X_e, and let D denote the full named outdegree vector. Let d(F) be the minimum Hamming distance of F to a binary cut delta(S), including the empty cut. Let k(F) be the maximum number of edge-disjoint triples whose three edges meet F in odd cardinality.

1. W_F is determined by D if and only if F is a cut.
2. E[(E[W_F|D])²] <= (3/4)^k(F) <= (3/4)^(d(F)/9).
3. For F nonempty, E Var(W_F|D)/Var(W_F) >= 1-(3/4)^k(F). The average conditional total-variation distance from a fair sign is at most (1/2)(3/4)^k(F).
4. For F=E(K_n), take m=floor(n/3). Three disjoint m-vertex sets A,B,C give m² edge-disjoint triangles (A_i,B_j,C_(i+j mod m)); each has odd intersection. The residual variance ratio thus tends to ONE exponentially in n², not to zero like O(1/n). This is a named observable, not an unlabeled isomorphism invariant.

## Proof

For a cut, multiply the signs in the outgoing direction at all vertices of S. The product at each vertex is (-1)^(n-1-D_v); each internal edge contributes a fixed -1, and converting the boundary directions to the reference orientation contributes a fixed sign. This determines W_delta(S).

If every triangle meets F evenly, root at r and assign binary vertex values u_r=0 and u_i=1_F({r,i}). On each edge ij away from r, the triangle r,i,j implies 1_F(ij)=u_i+u_j in F2. Hence F is a cut. Otherwise choose an edge-disjoint bank of k odd triangles. In the uniform tournament each independently has probability 1/4 of being a directed cycle. The map reversing the first cyclic triangle in the fixed bank is an involution on the event that at least one is cyclic. Since the triangles are edge-disjoint, it preserves the choice of first cyclic triangle. It preserves every named score and negates W_F. Thus for every possible score vector
|E[W_F|D]| <= P(no cyclic bank triangle | D).
Taking expectations, and using z²<=|z| for |z|<=1, gives the asserted upper bounds. In particular a noncut cannot be score-measurable. For nonempty F the sign has mean zero and variance one; the law of total variance gives the ratio. The TV identity for a sign is |E[sign]|/2.

Write B for the number of odd triangles of F. For each root r, form the cut by the rule above; its distance from F is exactly the number of odd triangles containing r. Thus nd(F)<=3B. A greedy choice of an odd triangle removes at most 3(n-2) odd triangles (all sharing an edge with it). Therefore k(F)>=B/[3(n-2)]>=nd(F)/[9(n-2)]>=d(F)/9. This proves the claimed exponential estimate.

This is an exact limit to a universal score-shadow theorem, even though specific global statistics such as Hamilton paths may possess very strong score approximations. It also distinguishes an entropy or mean-square assertion from exact recoverability. For the trivial character the conditional variance ratio itself is undefined.

## Finite replay

Enumerate all sign masks through n=5; group by named outdegrees and for every Walsh support calculate the squared conditional mean by summing squared signed fiber totals divided by the fiber size and 2^binom(n,2). Separately enumerate all binary cuts and greedily pack odd triples. 1,096 support checks at n=3,4,5; exactly 28 cut supports, with no misclassification or bound violation. This verification is not needed for the proof.

## Cross-connections

- [K4 parity star vs triangle](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/four-tournament-parity-return-star-versus-triangle.md): a triangle toggle preserves degree parity; a *directed* triangle toggle preserves actual degrees. The independent bank makes the latter distinction quantitative.
- [Map graph nested cut/cycle split](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-1382-map-graph-star-flips-nested-cut-cycle.md): star-flip invariants are cycles in the tile carrier. Here the dual operation flips directed triangles and exact Walsh invariants are cuts in the full carrier.
- [Quadratic-residue Walsh character balance](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/walsh_character_excess.py): a nontrivial binary character has equal signs on a complete coset. Here a score fiber is not a linear coset, but a literal first-eligible involution achieves exact cancellation on an exponentially large portion of the uniform ensemble.
- [Peer named theta ledger](https://github.com/eliottcassidy2000/each-problem/commit/533c9c6174bac6c67765147269fd327942d6661d): a directed triangle preserves scores while changing named degree-six observables. The current result controls parity characters rather than theta magnitudes.

No Chan-Pak, Collatz or other unrestricted open conjecture is claimed. A next problem is whether a comparably strong obstruction exists for fixed-degree, unlabeled motif observables under named score conditioning.
