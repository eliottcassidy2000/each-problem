# Odd-cycle clique bound and the exact SCC meaning of Turán equality

Source: [oracle S1 SmallHEnumerations](https://github.com/eliottcassidy2000/math/commit/e5f7d8cad1e107f4257ac0068c40e4575534404d), which enumerates necessary arithmetic alpha tuples in the small-H phase. The following uses actual simple directed odd cycles, not an audit of all imported Lean axioms or a claim that every arithmetic tuple is realizable.

Let alpha_j count unordered packs of j pairwise vertex-disjoint simple directed odd cycles, each counted up to cyclic rotation. Then H=sum_j 2^j alpha_j by the odd-cycle formula (alpha_0=1). Make the named disjointness graph G whose vertices are the individual odd cycles and whose edges are disjoint pairs. Its clique counts are exactly alpha_j.

## Theorem
If alpha_(k+1)=0, then alpha_2<=e(T_k(alpha_1)), the balanced k-partite Turán edge bound. If alpha_k>0 and equality holds, the odd-cycle overlap components are exactly k groups of balanced sizes and these groups are precisely the nontrivial tournament SCCs. In particular all alpha_j are elementary symmetric polynomials in these group sizes; H=product_i(1+2m_i), where m_i differ by at most one and sum to alpha_1.

Proof: Turán's theorem applies to the actual disjointness graph since it contains no K_(k+1). Equality makes G a complete balanced k-partite graph (with nonempty parts when alpha_k>0), hence its complement is the union of k cliques. It remains to identify the complement components.

Every vertex of a nontrivial strong tournament lies on a directed triangle. Indeed, if the out-neighborhood O and in-neighborhood I of v had no arc O->I, no path could get from v to I, contradicting strong connectivity. Each triangle is strong and lies within an SCC. Partition vertices covered by triangles according to the connected components of their named triangle intersection graph. An outside vertex facing a directed triangle must be uniformly oriented towards or away from that triangle, else a directed triangle crossing the partition is created (along the oriented cycle there is a transition between its two classes). Uniformity propagates along shared vertices of successive triangles, and hence between two entire components. Any remaining singleton vertex is also uniform towards each component. The quotient tournament must be transitive, since a quotient directed triangle would lift to an original directed triangle crossing components. Thus these components are precisely all nontrivial SCCs; adding longer odd cycles cannot merge distinct SCCs or disconnect a component. This proves the claimed identification.

## Consequences for the transferred arithmetic list
H<27 precludes a three-pack (three disjoint odd cycles alone give the eight subsets contributing at least 27). Mantel's bound strengthens the binomial coefficient bound to alpha_2<=floor(alpha_1^2/4).

- H=19: the archived arithmetic candidate (3,3,0,0) is impossible, since three pairwise disjointness edges on three cycle vertices imply a 3-pack. Remaining necessary candidates are (9,0,0,0),(7,1,0,0),(5,2,0,0); no blanket realizability assertion.
- H=9, tuple (2,1,0,0): exactly two cyclic SCCs, each with one odd cycle.
- H=15, tuple (3,2,0,0): exactly two cyclic SCCs with one and two odd cycles.
- H=25, tuple (4,4,0,0): exactly two cyclic SCCs with two odd cycles each.

These last three are all actual realizations and give exact SCC structures after arbitrary singleton SCC insertions. A strong tournament with one odd cycle is C3 by the triangle intersection coverage. If it has exactly two odd cycles, they are triangles and intersect. They cannot intersect at just one v: list them as v->a->b->v and v->c->d->v. To forbid another triangle through v forces b->c and d->a. But if c->a then a,b,c is a third triangle, and if a->c then a,c,d is a third triangle. Thus the two existing triangles share two vertices, cover exactly four vertices, and the orientation is unique up to swapping their nonshared vertices. The unique strong four-vertex tournament has exactly two directed triangles and no longer odd cycle. Hence the tuples above have cyclic SCCs C3+C3, C3+strong4, and strong4+strong4 respectively, ordered as appropriate. All other vertices are singleton SCCs.

## Independent finite check
Enumerated all labeled tournaments of orders 3..6 (33,864 in total), constructed reachability and the literal odd-cycle overlap graph from distinct-vertex directed paths with minimum vertex as cycle root, and checked that the named overlap components identify the same cyclic SCCs and that the Mantel bound holds when there is no triple pack. The proof also covers larger tournaments and does not rely on this census.

## Crosswalk
- [Archive named overlap rather than pair totals](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) uses the chromatic polynomial of the same named cycle object for an all-length closed-walk correction.
- [Archived six-deck separation](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c) is complementary: local-card matching does not recover all packing coefficients.
- [Marked components through contraction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) shows another setting where retaining the actual components rather than just a rank is critical.
- [Peer four-triangle correction](https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3): packing and overlap data are distinct; here equality in a graph extremum imposes actual SCC factorization.

Status: an all-k exact structural bound and equality theorem for physical cycle packs. It is not a full H-spectrum theorem (nor proof that remaining listed arithmetic candidates occur).
