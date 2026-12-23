# Sharp adaptive and fixed-bank query budgets for named forest endpoint pairings

S70 [archive forest-attachment carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session70_attachment_guard_alignment_20261026/README.md) proves the exact number (2r-1)!! of required pairing states on 2r named endpoints. Here the operation menu is restricted to one connector query at a time: ask whether joining two specified ends would close an already existing path into a cycle. Equivalently query whether those two endpoints are matched. This is a read-only test of the current pairing; no permanent connector mutation.

## Theorem

For an unknown perfect matching on 2r named endpoints, r>=1:

- deterministic worst-case adaptive query complexity is exactly r(r-1);
- minimum number of fixed nonadaptive pair queries is exactly 2(r-1)^2.

Both statements identify the entire perfect matching, not a scalar count or a distribution over pairings.

### Adaptive upper bound

Choose one endpoint. Its partner is one of the other 2r-1 vertices. Test candidates until the partner is found or all but one have been excluded. At most 2r-2 queries suffice. Remove the known pair and repeat on the remaining endpoints. Sum (2r-2)+(2r-4)+...+0=r(r-1).

### Adaptive lower bound

Maintain the graph of still-permitted pairs, initially K_(2r), whose possible perfect matchings are the consistent unknown states. Answer NO to any query whenever there exists at least one remaining perfect matching excluding that queried edge, deleting the edge. Otherwise reply YES; since the edge already belongs to every possible matching, this provides no extra constraint. This adversary is consistent at every step.

At a successful termination the remaining graph must have a unique perfect matching M. Between any two matched pairs of M there can be at most two of the four possible cross edges: any three contain two vertex-disjoint cross edges, which could replace the two M edges and create a second perfect matching. So the total remaining number of allowed edges is at most

    r + 2 binom(r,2)=r².

Originally there were binom(2r,2)=r(2r-1) edges. Each NO query deletes at most one; YES replies under this adversary eliminate no possible matching. Therefore at least r(r-1) queries were required. This argument needs no theorem on bridges of uniquely matched graphs.

### Fixed-bank characterization

Let U be the graph of unqueried pairs. A fixed query set separates all perfect matchings iff U has NO even cycle.

If it has an even cycle, its two alternating matchings differ only in unqueried edges. Extend both on the remaining (even number of) vertices by the same arbitrary pairing. The observed answers coincide. Conversely two distinct full matchings with equal answers have symmetric difference a nonempty disjoint union of alternating even cycles, each entirely in U. This proves the equivalence.

A graph on v vertices with no even cycle has at most floor(3(v-1)/2) edges. For completeness, each nontrivial 2-connected block is an odd cycle: if it is not a single cycle it contains a theta (three internally disjoint paths with common endpoints), found by an additional chord or a path outside a cycle returning to a distinct point on it. Among three path lengths two have equal parity, producing an even cycle. A 2-connected block with a cycle and more edges than the cycle must have such a chord or returning path, since any extra connected component off the cycle has at least two neighbors on it, else a cut vertex. Other blocks are bridges or isolated vertices. In a connected component, if its bridges number b and its odd-cycle blocks have lengths ell_i>=3, the number of edges is b+sum ell_i and the number of vertices minus one is b+sum(ell_i-1); these follow by adjoining blocks at their cut vertices. Each cycle length is <=3(ell_i-1)/2, and b<=3b/2. Summing over components proves the bound, including disconnected graphs.

For v=2r the upper bound is 3r-2, attained by r-1 triangles arranged in a chain with consecutive triangles sharing one cut vertex, plus one bridge attached at an end (for r=1 only one bridge). Such a cactus has no even cycle. Hence the minimum fixed query count is

    binom(2r,2)-(3r-2)=2(r-1)^2.

This proves the second theorem and supplies the explicit optimal unqueried pattern.

## Numerical and structural consequences

For r=2,3,4,5 the adaptive costs are 2,6,12,20, and fixed-bank costs are 2,8,18,32. The exact adaptive saving is (r-1)(r-2), quadratic in r despite a pairing entropy of log2((2r-1)!!). The gap distinguishes allowable local tests from arbitrary binary encodings.

The theorem joins the archive's K3,3/Petersen port distinctions, the S60 spoke perfect-matching overlap and the S54 endpoint receiver, where changing the allowed question bank also changed the optimum. The fixed-bank cactus is a literal forbidden-cycle structure, not a claim that all actual square-sum hosts realize every connector. If the graph host restricts connector availability, if the pairing changes after a test, or if reads are noisy, these budgets do not automatically apply. No Graceful Tree Conjecture or general Hamilton-count coverage is proved.
