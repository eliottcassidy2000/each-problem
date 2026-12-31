# S656: finite score-fiber absoluteness under protected arcs

Source: [actual S656 carrier atlas](https://github.com/eliottcassidy2000/math/blob/750edd9dccb7c6cd61a8e5d95a4706c751ee6afc/05-knowledge/hypotheses/HYP-2232-continuum-hypothesis-cardinal-shadow-carrier.md). This supplies an exact finite version of the archive's "forcing jackknife": when does checking local perturbations suffice to certify invariance across all completions with the same retained register?

## Sharp local move theorem

Let F be any finite simple graph on the tournament vertex set. Edges of F may vary; all other tournament arcs are protected and fixed arbitrarily. Fix a feasible named outdegree vector. The resulting score fiber consists of all orientations of F with prescribed free outdegrees, the protected contributions being constants.

If F has a cycle, put g(F)=maximum length of an induced cycle of F (an undirected chordless cycle). Every score fiber is connected by reversals of directed induced cycles of F of length at most g(F). Moreover g(F) is the **best universal bound** for the given F, even if allowed moves are arbitrary simultaneous reversals of at most g(F)-1 free edges preserving all scores. If F is a forest every feasible score fiber is a singleton.

Proof of connectivity: given completions X,Y, orient their differing free edges as in X. Equal named scores give equal in/out degree at every vertex in this difference digraph. Decompose its edges into edge-disjoint directed simple cycles, and reverse them sequentially. Every step retains scores and protected arcs.

To reduce a directed cycle with a free chord u→v, reverse the directed subcycle consisting of that chord and the segment v→...→u. The chord now points v→u, so reverse the other subcycle, with segment u→...→v. The chord is restored; precisely the original cycle edges have reversed. Both subcycles are strictly shorter. Inductively, every original cycle of length L can be reversed by at most L-2 directed chordless cycle reversals (the two lengths sum to L+2, and for a chordless leaf cycle length >=3, one move <=L-2). Thus X,Y are connected by at most D-2c steps when D differing edges are decomposed into c directed cycles. For distinct X,Y this is at most D-2. A forest has no directed simple cycle at all, so X=Y.

Sharpness: choose a longest induced cycle C. Orient its free edges cyclically; orient outside free edges by a total order, and all free crossing edges from C to the outside. The only possible directed free cycle is the whole C, up to rotation. Its reversal is another completion of the same score vector. No smaller directed cycle reversal is available at this initial completion. In fact any simultaneous score-preserving edit of free edges must itself have balanced difference digraph, hence contain a directed free cycle; at least g(F) edges must change. Protected arcs are arbitrary and contribute a fixed offset to scores, so this provides a sharp fiber for every fixed protected orientation.

Corollary: given any finite predicate on completions, it is constant on each score fiber iff it is invariant under every legal reversal of a directed induced cycle in F. Thus an exact necessary-and-sufficient local invariance certificate exists; checking only triangles is universally sufficient iff F has no longer induced cycle. Merely checking some convenient triangles, or snapshot counts, is not sufficient. If all edges free, F is complete and g=3, recovering ordinary triangle-flip connectivity of fixed tournament scores.

## Independent finite replay

Exhaustively tested all free graphs on 1 through 5 named sites, all their orientations, grouped by exact named free-outdegree vector. For each fiber, BFS from one representative using only directed chordless cycle reversal visits every orientation in that fiber.
Graphs: 1,099; orientations: 59,809; fibers: 40,398; nontrivial fibers: 10,545; local move examinations: 195,704. No disconnected fiber. Independent arithmetic-bridges review confirms sharpness, chord decomposition and quantitative step bound.

Executable pseudocode:
```
for each undirected free graph F:
    cycles = all vertex subsets inducing a connected 2-regular graph
    group all orientations of F by vertex-outdegree vector
    for each group:
        BFS starting at one orientation
        for each visited orientation and each cycle in cycles:
            if all cycle arcs run cyclically in either direction:
                add orientation obtained by reversing the cycle
        assert visited == group
```

## Why the actual continuum hypothesis analogy has a limit

This theorem is a finite connectivity/invariance result, not set-theoretic forcing. CH is a statement about the continuum in comparison with aleph_1, and its independence from ZFC (assuming consistency) concerns the sets present in models, not an unknown cardinal that can be inferred from finite scalar twins. In transitive inner/outer models sharing standard natural numbers, all first-order arithmetic truth is absolute: integer operations and bounded predicates agree, and ∀,∃ over the same natural-number domain preserve agreement inductively. In particular the fixed Collatz convergence sentence, rational solubility of a specified integer polynomial, and stabilization of a specified effective finite-group automorphism iteration cannot change truth merely by adding new sets of integers. This does not decide those statements or rule out independence on other grounds; it only rules out using a generic real to change their arithmetic truth. The meaningful finite analogue is the explicit completion space and proved local-to-global invariance criterion above.

Three archive lenses: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The [protected-mark interval cover](https://app.slack.com/archives/C0CR5PHT4LR/p1798691265637119) distinguishes preserving endpoints from every score; the present theorem fixes every score and arbitrary protected arcs, giving the exact move bank instead.