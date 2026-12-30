# Exact equality in the odd-module determinant transfer

This is a direct companion to [Euler's strict Hamilton substitution law](https://github.com/eliottcassidy2000/each-problem/commit/00d0ed487ea4f1efd8455dbc2f76f5695b893992) and [mixed-parity Pfaffian factor](https://github.com/eliottcassidy2000/each-problem/commit/bc4834ab1d303f63008d4423b71263f46a835804).

For a vertex v, color each Hamilton path of T-v by 0 on N^+(v) and 1 on N^-(v). The exact number of insertions of v is 1 plus the number of adjacent 01 contacts, by telescoping the two endpoint indicators and interior 10 transitions. Consequently H(T)-H(T-v) is the total number of named 01 contacts across those paths. It is positive iff v belongs to a nonsingleton SCC: a directed triangle v->a->b->v gives a directed path a,b that can be extended to a Hamilton path of T-v preserving their order (standard successive tournament insertions), so must have a 01 contact. Conversely an adjacent 01 contact itself makes a triangle with v. For a set S of deleted vertices, equality H(T)=H(T-S) holds exactly when every member of S was in a singleton SCC of the original tournament. Necessity follows by deleting any offending vertex first, sufficiency by successive deletion of acyclic singleton SCCs.

Let T=B[H_i], O the set of odd fibers, D the positive square-root determinant from the cited parity theorem. Assume H(B[O])>=D(B[O]) and H(H_i)>=D(H_i) for every fiber, where the empty tournament has H=D=1. Then H(T)>=D(T), and equality occurs iff:
1. H(B[O])=D(B[O]);
2. every H(H_i)=D(H_i);
3. every fiber with >=2 vertices sits at a singleton SCC of B.

Indeed the chain H(T)>=H(B) product_i H(H_i)>=H(B[O]) product_i H(H_i)>=D(T) consists of positive factors. Equality in the first inequality is exactly Euler's criterion. It already implies the equality in the second: each even fiber is expanded, hence each omitted base vertex is a singleton SCC. The final step has equality precisely factorwise. Thus an H=D equality cannot enter via any expansion at a cyclic vertex even when the expanded module is deleted by the odd-only determinant projection. This characterizes the equality cases of this *conditional inductive transfer*, not all primitive tournaments.

The path insertion ledger is a two-color marked crossing, reminiscent of the [critical marked-exit charge](https://github.com/eliottcassidy2000/each-problem/commit/51057ee140e09559914abc3495c807d60d038abd), where keeping crossing-time data improves the aggregate estimate. No equivalence of conjectures is asserted.
