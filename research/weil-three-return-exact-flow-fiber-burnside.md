# Three-return DAG flow fibers

Let a DAG with source s, sink t carry an integral nonnegative s-t flow f of value r. A return history is an s-t path followed by a fixed reset; forget order of the r histories but retain their exact edge multiplicities. Parallel edges may be named separately.

The number of labeled r-tuples of paths with that flow is L(f)=∏_v f_v! / ∏_{e out of v} f_e!, where v runs over all vertices except sink, f_v is outgoing flow (at source r). Process vertices in topological order. Each receives exactly f_v distinct labels (or r labels at source), and assigning them to outgoing edges with the prescribed occupancies has that multinomial count. These choices propagate uniquely to paths, so multiplication is exact.

For r=3 the unlabeled fiber is exactly (L+3A+2B)/6. Here A=1 iff the named edges with f_e>=2 form a single s-t path; B=1 iff every f_e is divisible by 3. Proof: Burnside on the labels. A transposition fixes exactly paths with the two exchanged labels following the same path P. Every edge with flow>=2 must be on P, because the remaining label can contribute at most one. No smaller-flow edge is on P. Thus the doubled path is forced, and if it exists subtracting twice its incidence leaves a nonnegative integral value-one DAG flow, necessarily one path. A 3-cycle fixes a triple exactly when all three paths agree, equivalent to the divisible-by-three condition. The identity fixes L histories. This distinguishes actual edge ownership from mere counts.

The formula gives O(V+E) arithmetic operations for a named three-flow chart, no enumeration of all paths or nonlinear constraints. For general r the Burnside sum over cycle types uses weighted paths with multiplicities equal to permutation cycle lengths; repeated labels on each cycle are forced to agree, but distinct cycles of weight>1 need not be individually determined by a single threshold. The r=3 collapse is the simplest nonbinary case.

This is a combinatorial consequence of the named edge-flow model, not an assertion about every tournament or ordinary Collatz.
