# Strict deletion-relief is an arborescence forest, not a counterexample detector (S504)

Source: [S504](https://github.com/eliottcassidy2000/math/commit/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438), actual S470 and S500 pressure implementations at that revision. S504 audited endpoint-peeling overlap and transitive reduction over first-even LRC ladders; the following structural obstruction is independent of all sampled times.

**Theorem.** Let n≥3 and d be any symmetric real dissimilarity matrix on named vertices (ties and coincident points allowed). Write m_i,s_i for the smallest and second-smallest off-diagonal entries in row i, counting multiplicity. Define R_i(j)=min_{k≠i,j}d(i,k)−m_i. Direct j→i iff R_i(j)>R_j(i), as in the archived code. Then:
* Every vertex has indegree ≤1: R_i(j)>0 requires j to be the unique nearest vertex to i.
* Every edge j→i strictly increases the lexicographic pair (m_i,s_i): m_j≤d(j,i)=m_i; if equality holds, R_j(i)=s_j−m_j (also when the minimum is tied), while R_i(j)=s_i−m_i. The strict comparison yields s_j<s_i.
* Consequently there is no directed cycle. With indegree at most one there is also no undirected cycle, since an undirected cycle in an acyclic orientation must contain a vertex with two incoming edges. Each nontrivial connected component is a rooted outward arborescence.
* Every edge is its own transitive reduction: an alternative path into its target would give another incoming edge (or a cycle). Hence every nonempty pressure graph has retention ratio exactly one. Its edge count is n minus its number of components, isolated vertices included.

The source's reported mean retention ratios below one are entirely due to the explicit `if row.arcs else Fraction(0)` convention in summarize_case. In particular they measure the fraction of *nonempty* pressure graphs, not almost-but-not-exact sparsity. Its d1_descent_count uses m_j≥m_i; for genuine arcs this is equality, not an independent geometric decline. Every pressure DAG census is automatic even for a hypothetical LRC counterexample. The sink/private overlap remains a genuine statistic, but acyclicity and transitive reduction cannot diagnose LRC unless one changes the relation (e.g. actual marked endpoint incidences across time, rather than deletion at a single time).

Independent exact integer replay: for n=3,…,8 enumerate the first min(10^n,50000) base-ten tuples of point positions on the circle of circumference 10 (211,000 tuples, repeated positions included). Compute distances, both deletion reliefs, indegrees, and topological traversal. All pass. Example positions (8,4,2,1,0) have arcs 4→0,2→1,3→2,3→4 in zero-based labels, a full tree.

This corrects the structural interpretation, not the finite endpoint overlap counts or the endpoint protection-core theorem. In particular, a named interval-cover cycle can never be certified by this strict single-time pressure relation without additional higher-order or cross-time information.
