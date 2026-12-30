# The heptagon-height filtration has exact birth and merge rates

This follows Hadamard's literal seven-sheet cursor map and exact Euler boundary, and the user's request to combine hyperbolic heptagons, ternary tree and physical return. The arithmetic height filtration is a different geometric object from a metric ball around the heptagon. Its births and merges have exact densities, while the immortal bars supply a precise global Collatz target.

Retain Hadamard's carrier
\[
S=\{A>0:3\nmid A,\ v_2(A)\equiv0\pmod6\}.
\]
Its map F(A) is A/64 if A even; for A odd, (3A+1)/2^r with r=1+((v2(3A+1)−1) mod6). This is the cursor bijection A=64^j x (x positive odd unit). For each A its three children are 64A and the two odd unit inverse children with k=1,...,6 legal in the appropriate mod9 classes. Each vertex has exactly one parent, except the fixed 1 loop, and the sevenfold lift replaces that loop with the heptagon.

Consider the increasing filtration of finite induced integer-carrier graphs S∩[1,X], adding one A at a time. Ignore the distinguished base vertex 1 (its loop does not affect H0). A's defer child64A is larger. All odd children with k>=2 are larger than A for A>1 (4A−1>3A). The only possible smaller child is k=1, which is a legal unit child iff A≡2 or8 mod9, and then (2A−1)/3<A. There is at most one smaller child. Its parent is smaller except for odd A>1 with v2(3A+1)≡1 mod6; in that case the parent is (3A+1)/2>A.

**Exact event classification.** A>1 is a new H0 birth iff it has larger parent and no smaller child. It merges two previously distinct components iff it has smaller parent and smaller child. If exactly one smaller neighbor exists it simply attaches, producing no H0 change. A merge between two already connected vertices would require a cycle closure rather than a merger; for the two-smaller case that can occur only at the largest vertex of a directed cycle. Thus in the presence of hypothetical other oriented integer cycles, the 'merge' candidate can instead be a cycle-closure event; this must be kept as a separate marked type. (For a cycle-free or known convergent component, every two-smaller candidate A>1 is a genuine merge.) At all other times the classification is by literal adjacency, not spectral curvature.

**Densities of the marked event banks.** The 2-adic density of v2(A)≡0 mod6 is sum_{j>=0}2^(-6j-1)=32/63. The condition A odd and v2(3A+1)≡1 mod6 has density sum_{j>=0}2^(-6j-2)=16/63, and depends only on powers of two. Among the nine residue classes mod9 there are six units, of which precisely two have a smaller child. Consequently CRT and geometric valuation tails give counts through X:

    carrier V(X) = (64/189)X + O(log X);
    births = (16/63)(4/9)X + O(log X) = (64/567)X+O(log X);
    two-smaller merge-or-cycle-closure candidates
           = (32/63−16/63)(2/9)X+O(log X)
           = (32/567)X+O(log X).

For each fixed valuation shell the indicated congruences give one progression per mod9 mark and exact count up to O(1); only O(log X) shells can contain a number <=X, and the omitted geometric tails contribute O(1). This proves the estimates without equating unresolved cycles with discarded events.

The filtration Euler boundary is the difference of birth and two-smaller edge surplus rates, (32/567)X+O(log X), in agreement with the peer direct outward-parent count. To recover actual H0 one must add the number of cycle closures for extra cycles, as dictated by χ=H0−H1. The sevenfold lift gives seven copies of each off-base marked event, with the trivial heptagon core handled separately. This is a literal arithmetic analogue of Gauss–Bonnet boundary accounting: even if Collatz is true, a linear number of transient components is present in physical height cuts. Thus a linearly growing boundary does not demonstrate divergence, nor would comparing it to regular {7,3} metric-ball growth prove convergence.

## Global marked death condition

Use the usual H0 persistence rule on the filtration: label each component by its smallest integer seen (its birth); at a merger retain the older/smaller label and mark the other label's death height. In the full graph connected components are exactly functional-graph basins (a common forward tail). Any label not equal to the minimum of its full component eventually dies: choose a finite connecting path to a smaller vertex and wait until its largest height is included. Conversely the minimum of each full component is immortal. Therefore Collatz is equivalent to the single immortal H0 label 1 on the unit cursor carrier (odd nonunits flow into a unit after one accelerated step and initial even halving is harmless). Each extra component, cyclic or acyclic, gives another immortal label.

The death height of a transient label is the minimax connection height along a path to a smaller physical label. A literal forward first descent gives one upper certificate for it; an asynchronous join with a smaller root can also certify death without earlier forward descent below the start. This is exactly the earlier first-hit-versus-meeting distinction. The classified birth and merge candidates do not prove all but one death occurs. A proof needs a global control of immortal marks or a quantitative minimax connection theorem, not only the Euler boundary or hyperbolic-tree spectrum. No full Collatz claim is made.
