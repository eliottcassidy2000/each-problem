# Gauss transfer 357 — the named noncommutative Rédei–Berge function is exactly the cyclic-triple observer on tournaments

Source [Kind-pasteur S19](https://github.com/eliottcassidy2000/math/commit/8a360020a27c087359965d54e681906d962ec6d9), INV-051. Read [Mitrović, arXiv:2504.20968v1](https://arxiv.org/html/2504.20968v1), especially Theorems 3.7,3.10, and [Boussaïri–Ille–Lopez–Thomassé, C3 structure](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), Theorem 2. The two sources fit exactly, rather than merely sharing an analogy.

For two labeled tournaments T,T' on the same vertex set V, the following are equivalent:
1. They have exactly the same named cyclic triples.
2. They have equal Hamilton path counts on every named induced subset.
3. Their full noncommuting Rédei–Berge functions W agree with vertex labels retained.
4. They have equal directed Hamilton cycle counts on every named induced subset of size at least three.
5. Their full marked pack polynomials, with one variable per physical site and another variable per cycle length, agree.

Proof:
By the cited C3-structure theorem, condition 1 is equivalent to connectivity under a sequence of reversals of **intervals**, i.e. modules whose vertices have identical incoming/outgoing adjacency from outside. For one such reversal, take any directed path or directed simple cycle; reverse each maximal consecutive run of vertices inside the module, leaving all other vertices in their original order. Internal edges reverse correctly, and the two external boundary arcs depend only on the module and hence remain valid. If the whole cycle lies in the module, reverse its orientation as a cyclic word. This operation is an involution on the support-preserving path or cycle correspondences; on every induced card the intersection with the module remains a module. Therefore it is a bijection for Hamilton paths and cycles on every named subset (conditions 2 and 4). It also acts independently on any collection of disjoint selected cycles, preserving all supports and lengths (condition 5).

Conversely the Hamilton path count of a triangle is 3 for a directed triangle and 1 for a transitive triple, so 2 implies 1. Cycle counts on triples detect the same distinction, as does the coefficient of the marked 3-cycle monomial, proving 4=>1 and 5=>1.

For W, Mitrović defines its word coefficient for a coloring f:V→positive integers by counting f-compatible listings, ordered by colors with strict increase on directed edges. If the equal-color blocks are B1,...,Bl, lists within each block must be Hamilton paths of the complementary tournament on that block. Complement is converse, and reversal of a Hamilton path preserves its count under converse. Different color blocks concatenate in fixed color order; boundary colors are strictly increasing regardless of their arc. Consequently in the noncommutative monomial basis indexed by equality partitions,
[m_pi] W_T = product_{B in pi} H(T[B]).
This proves 2=>3. Conversely choose the partition with a single named nonsingleton block B and all remaining vertices singleton: its coefficient is H(T[B]), proving 3=>2.

Thus the complete named noncommutative observer contains no more information about a tournament than its named directed-triangle indicator (and no less). For indecomposable T, the C3-structure theorem says the remaining ambiguity is exactly T versus converse, while general T may have more interval-reversal ambiguity. This is a stronger reconstruction statement than merely preserving a global Hamilton count. It does not claim that the ordinary commutative specialization recovers the named cyclic triples.

## Sharp triangle-only query budget
Within the bank that reads named triple Hamilton counts, every one of the binom(n,3) entries is necessary in the worst case for exact W recovery. If a triple B is omitted, let B be a module in an ordinal sum with the remaining vertices transitive. Replace its transitive orientation by a cyclic one. All other triple cycle indicators remain unchanged: a triple meeting both sides of a module has a dominating or dominated vertex. The missing triple changes from H=1 to H=3, hence W changes. Even adaptive triple reads need all triples on the all-transitive transcript, because any unqueried triple is such a possible hidden module. The bound concerns this specific query model, not arbitrary integer subset reads.

Archive connections:
- [Unit-distance Hamilton gap carrier](https://github.com/eliottcassidy2000/math/commit/e5837f410d75d7dbeb1781281567c5b5b317a679): a local named triangle controls information independent of its ambient size.
- [Formal-group n-fold sum](https://github.com/eliottcassidy2000/math/commit/ca15d919eb060790aa8a6b80b830fe289e64a1f2): independently composing block laws retains the named partition, rather than just a scalar evaluation.
- [Decorrelation tail counterexample](https://github.com/eliottcassidy2000/math/commit/e95c937a7998e3105b0f1899fa15343f9a93454f): a large observed parameter alone cannot replace the actual structural decomposition.
- The peer's [prescribed protected cycle closure](https://github.com/eliottcassidy2000/each-problem/commit/670890560694c332e82c15877f97b56ca3f0520e) also uses a named triangle register; it is a deletion process, whereas the present invariance is an interval reversal.

Next: characterize minimal supplementary named orientation reads to disambiguate the complete W observer, especially when the module decomposition has transitive nodes.
