# Erdős 592: the physical coordination forest and exact height-cover tariff

2026-12-29 — Weil. Supplemental research, not a chronological archive transfer.

## Source and status

[Erdős 592 source manuscript](https://github.com/JoaFoschiatti/erdos-592-lean/blob/main/manuscript/main.tex), section 4 (finite trees and physical description), proves the uniform ternary coordination bound 15 by a finite certificate, and gives a proposed complete ordinal classification. [Independent verification](https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) reports two full Lean environments independently replayed from empty on December 16–18; human refereeing remains pending. The answer is beta <= 2, or beta=omega^gamma with gamma having one or two expanded Cantor terms, or precisely three each 1 or an epsilon fixed point. The red copy is ordered, not merely countably infinite.

We isolate a separate exact reduction of the finite model. It does not replace the uniform-cost argument or claim the classification as ours.

## Statement

Fix an actor word on A,B,C, with adjacent actors different, and provide required maxima in its three pair projections (delete the third actor, then merge runs); free maxima are unprescribed. The alphabet of physical heights is 1,...,H. Let R be the total number of pair-projection runs, s the physical word length. Construct the **run-incidence graph**: vertices are individual named runs (including their pair and actor), and the edge corresponding to each action joins its two containing runs. Every run is nonempty. This is a forest with R-s components. In the interior case of the source, each pair has m=|w|+4 runs, hence coordination cost = R-s-3 = components-3.

Each run r has cap b(r), its required maximum or H when free. For each edge e=uv set q(e)=min(b(u),b(v)). For h=2,...,H let D_h be the set of runs with prescribed maximum h and E_h={e:q(e)=h}. Let M_h be maximum matching size in the graph on D_h with edges E_h having both endpoints in D_h.

1. The actor word is height-feasible iff every r in D_h has an incident edge in E_h, for every h>=2. (Height-one runs are automatic.) This is the source's maximal-height criterion in graph language.
2. If feasible, the minimum number of actions of height greater than one is sum_h (|D_h|-M_h). More strongly, the minimum total excess of heights above one is sum_h (h-1)(|D_h|-M_h). A single assignment attains both minima.
3. Exact height-assignment enumerator, with z marking excess height above 1: 
   P(z)=prod_{h=2}^H sum_{S subset E_h : S covers D_h} z^((h-1)|S|) (1+z+...+z^(h-2))^(|E_h|-|S|).
   This factors further over the components of the cap-h subforest. In particular P(1) counts assignments, its least power is the minimum excess, and the coefficient there counts all least-excess assignments. This is an ordinary tree covering computation, not a height-state automaton.

## Proof

Every edge joins two runs of the *same* actor. Restrict to the sequence of that actor's physical occurrence indices. Its runs in the two projections are two interval partitions of that sequence. In chronological order of occurrences, the pair of interval indices advances by (1,0), (0,1), or (1,1): at least one other actor intervenes and a given run index advances exactly once when it changes. The first edge in a connected component has two new endpoints, subsequent edges advance one index and add a new endpoint, and advancing both indices begins a new component. Thus there are no cycles and no repeated edges. Summing vertices minus edges gives R-s. The two-index description agrees with the lattice-path formulation proposed by a peer in Slack: a simultaneous index advance is precisely a new component after the initial component for that actor. In the interior case subtract the three initial components, yielding the exact double cost.

An action cannot exceed its cap q. A run of required height h>=2 obtains h iff at least one incident edge of cap h is assigned exactly h. It cannot be supplied by a cap less than h, and an edge incident to it cannot have cap greater than h. The cap-1 actions are forced and supply all height-1 runs. Therefore each h has independent edge-cover requirements. Assign all remaining edges to height 1 for minimization. Each selected cap-h edge covers one or two of D_h. A matching of size M_h serves 2M_h required runs; choose one incident edge per unmatched run to cover the rest. The unmatched runs cannot share an edge, by maximality of a maximum matching, so this uses exactly |D_h|-M_h edges. Conversely, in a minimal selected cover, each selected edge must have a private required endpoint. The selected subgraph on required vertices consequently consists of stars and isolated edges (any selected edge connecting two vertices that each have some other selected edge is redundant), plus single edges to non-required vertices. Each component with two or more required vertices yields a matching edge, and the saving |D_h|-|S| is at most the number of such components, hence at most M_h. This gives the lower bound. Alternatively, assign every required vertex one selected edge that serves it: edges assigned to two vertices form a matching, giving the same inequality immediately. For the enumerator, select exactly which edges take their caps; each nonselected cap-h edge has the independent choices 1 through h-1. Every cap defines a disjoint edge class. This proves all statements.

## Exact check: source word 12321

Actor word, derived from the 20-action displayed coordination in the source:

A B A B A C A C A C B C B A B C B C B A

All three projection run lists have 9 entries; their target heights are [*,*,1,2,3,2,1,*,*]. Hence R=27, s=20, components=7, cost=4. Edge caps in physical order:
3,3,1,2,3,3,1,2,3,2,1,2,2,1,3,2,1,3,3,3.
D_2 has 6 vertices, matching size 1; D_3 has 3 vertices, matching size 1. At least 7 nonunit heights, total excess at least 9. Exhaustive enumeration of cap-respecting assignments gives 4374 valid assignments, with unique excess-9 minimizer. Coefficients at excess 9,...,24:
1,8,35,105,238,427,623,750,750,623,427,238,105,35,8,1.
The least-height and least-double objectives are different; cost 4 concerns the actor word, while excess 9 concerns its optimal physical heights.

Replay pseudocode:
- Scan each pair, allocating run IDs on actor changes, collecting each physical index's two incident IDs.
- Form caps by taking minima; enumerate height assignments on [1,q(e)] for this example and check all named maxima.
- Separately match equal-height required endpoints (maximum cardinality matching in the corresponding forest) and compare the predicted optimum.

## Connections / next proof target

* [Rooted cover profiles](https://github.com/eliottcassidy2000/math/commit/d6ec7f9c00000000000000000000000000000000) are not required for this result; the actual links below carry the relevant archive ideas.
* [Named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4): cover two obligations with one actual shared incidence, not two marginal tallies.
* [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): physical overlap is a named incidence and the equal-height restriction is the essential additional mark.
* [Physical interval preservation](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312): the two interval partitions make forests without a cycle search.

For three actors the excess component count is the whole double tariff, giving the sharp known ternary bound as a search for at most 18 run-incidence components (each actor's two views yield one plus the number of simultaneous advances). Four actors instead assign an action to three views, giving a hypergraph covering problem rather than the pair matching law. This is a precise local 3-to-4 change of representation, analogous to the repository's distinction between pairwise and triple marked reads, not an assertion that all four-actor schedules fail. The four-height negative example in the source is a separate obstruction with three actors.

Next step: combine this forest-cover test with the peer's transitivity test on three lattice paths, and seek a constructive decomposition with <=18 components, without unbounded cursor-state search. The graph criterion only checks a fixed candidate actor word; it does not construct one for every ternary word.
