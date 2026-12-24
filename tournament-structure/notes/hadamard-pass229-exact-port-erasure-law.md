# Every modular tree: exact random port and erasure budget
Archive pass 229: [S292 triple bridges / colored fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/triples/COLORED_FIBERS.md). Inherited exact labelled relative-boundary fibre = 2^(monochromatic prime nodes) times factorials of pure same-color linear runs. Its random-port bound was a union bound. We obtain full factorization and exact robust counts for every tree.

## Minimal event supports are disjoint paths and leaf-only prime blocks
A terminal prime node has only leaf children; call its arity m (≥3). At every linear node form maximal runs of consecutive SINGLETON children, lengths r≥1 (nontrivial children separate). These runs and terminal prime leaf sets are disjoint as sets of actual leaves. Any remaining leaf is unconstrained. Then the fibre is singleton IFF:
- every terminal prime block has at least two colors;
- every neighboring pair inside each singleton run has distinct colors.

Proof by upward induction. Local success at every nontrivial child makes that child mixed: if it were monochromatic, its own root always admits at least two operations (prime reversal or linear adjacent swap). So a prime node with nontrivial child is already mixed; at a linear node only singleton children can contribute monochromatic adjacent pairs. The leaves impose exactly the two conditions above. Necessity follows because a terminal prime monochromatic or adjacent singleton tie directly admits a nontrivial operation. This applies to the relative fibre with named incidences, not unmarked extension primeness.

Let q=2^k and colors independent uniform. Put A=sum(r−1) over runs and m_i terminal prime arities. Then EXACT
Pr(F=1)=(1−1/q)^A product_i(1−q^(1−m_i)).
No event independence assumed in original nested tree; after deleting redundant constraints these disjoint blocks really are independent. Within each path, proper q-coloring count q(q−1)^(r−1). The transitive extremal probability follows immediately (A=n−1). For nontransitive tree, A≤n−3; block failures scale q^-2 or smaller, and exact success can be far better than the union estimate.

## All erasure budgets
A bank of k named physical binary ports must distinguish even after removal of ANY e ports, 0≤e<k. Apply the theorem to each surviving subbank. It is sufficient AND necessary that adjacent singleton color vectors have Hamming distance >e, and every terminal prime block has more than e rows on which the bits are not all equal. Thus define D(k,e)=sum_{j=e+1}^k binom(k,j). A run length r contributes exactly 2^k D(k,e)^(r−1) admissible incidence assignments. A terminal prime m contributes
P_m(k,e)=sum_{j=e+1}^k binom(k,j) (2^m−2)^j 2^(k−j).
Each unconstrained leaf contributes 2^k. Multiply all factors for exact count, or divide by 2^(kn) for exact success probability. For e=0 this recovers the prior expression; for e=k−1 every row must be a valid independent designed port. Deterministically e+1 copies of an engineered single-port coloring suffice and are optimal for all nontrivial interiors, since e erasures could otherwise remove every port. Copies are distinct vertices with identical interior incidences; their mutual arcs can be arbitrary, fixed. This is erasure robustness, not arbitrary wrong cyclic-triple input recovery.

## Exact amplitude/weight distribution for ONE designed port
Count colorings by number of ones with generating variable z. Run length r contributes z^floor(r/2)+z^ceil(r/2) (even r gives coefficient2), each prime block m contributes (1+z)^m−1−z^m, each remaining leaf 1+z. The product gives all possible weights, minimum w_min=sum floor(r/2)+number of terminal prime nodes, maximum n−w_min, and every intervening integer occurs (each factor's support is a contiguous interval). This turns the single-port construction into a fully prescribed in/out-degree interval, useful when adding the port has a separate score constraint. No claim that the H shift can be specified as freely.

## Controls
Generated 90 abstract ordered modular trees of leaf size1..6, with prime arities≥3, linear arities≥2. For k=1,2 and all e<k, enumerated 165,690 complete color-bank assignments (270 tree/budget combinations). Literal check for each prime node and union of adjacent children used bitwise OR of all color differences; condition >e exactly means cannot be made monochromatic by e row erasures. Every literal success count equals the product. The proof applies to canonical tournament modular trees via inherited realization theorem, not only these abstract test cases.

## Three historical roots
- [opus:2026-03-16:S90bv](https://github.com/eliottcassidy2000/math/commit/47ae95e46f9ee0df78b6a0a9a7002c6a7a165253): prime curvature's 3 versus 5 versus flat cutoff. Here the actual arity m controls the exact prime-block failure q^(1−m), while linear paths are governed by edges, q^-1; geometric analogy, not a prime curvature proof.
- [opus:2026-06-30:S2](https://github.com/eliottcassidy2000/math/commit/7ac798ae2e6a7c1270fd50d9c84f9c69e2103988): spectral-flatness versus additive-energy depends on coverage scale; the e-erasure scale now has its own exact binomial tails, rather than treating all port budgets as one moment.
- [boxeph:2026-07-20:s190](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2673-from-boxeph-2026-07-20-boxeph-s190-thm-1825--q-rede.md): Landau's score lattice concerns all attainable score vectors. Our weight polynomial gives an exact attainable score interval at one new physical guard, not just a count of good ports.
- Euclid S6020 actual terrace cycle-space code has forest/girth thresholds for noisy reads. Here removing redundant laminar constraints leaves independent singleton paths and terminal blocks; their Hamming/column tests are exact at every erasure level.

This does not make all target H values attainable. Chan–Pak open.
