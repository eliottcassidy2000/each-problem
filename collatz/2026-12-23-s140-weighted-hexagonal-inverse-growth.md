# S140 transfer: a stronger two-type Collatz inverse-growth exponent

Cycle 5/5051, reconciled chronological index 4793. Source [S140 Collatz honeycomb proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/collatz_hex/PROOF.md) and [proper induced unit-distance refinement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/hadwiger_nelson_refinement/PROPER_UNIT_DISTANCE_REFINEMENT.md). S140's equal five-clock binary supply proves growth base at least 2^(1/5) in ordinary Collatz distance. The following sharpens the pointwise geometric-capacity obstruction by accounting for variable-cost odd predecessor ports and retaining the child's mod-three type. It does not prove convergence, and does not assert the optimal true inverse-growth exponent.

## The theorem

For the standard positive Collatz graph, every component has ball-growth lower exponential rate at least lambda_*=1.21486232248..., the unique real root greater than one of

    lambda^6=lambda+2.

More precisely, for every lambda with 1<lambda<lambda_* and every root in any component, its radius-R undirected ball has at least c(root,lambda) lambda^R vertices. This exceeds the previous equal-clock lower rate 2^(1/5)=1.148698... . In particular a uniformly δ-separated Euclidean placement in R^d, or a faithful lattice injection with polynomial ball growth, must stretch an edge within radius R by at least order lambda^(R/d)/R. The result is unconditional even in a hypothetical nonconvergent component.

## Two types and six-clock ports

For a positive odd n coprime to 3, odd predecessors in the accelerated U graph have the form m=(2^a n-1)/3 with a>=1. They survive as 3-units exactly when 2^a n is 4 or 7 mod9, producing m=1 or 2 mod3 respectively. Going from m to n takes exactly a+1 ordinary steps (one odd step and a halvings). The first two marked exponent gates, then repeating with increment six, are:

    n mod9    a for child type 1     a for child type 2
      1              2                      4
      4              6                      2
      7              4                      6
      2              1                      3
      5              3                      5
      8              5                      1

Every displayed child is a positive odd 3-unit. The table uses only the child's mod3, not its next mod9 state (that would need extra precision, as S140 correctly warns).

Fix lambda>1. Assign type weights w_1=1,w_2=lambda. For a parent of type i and a child of type j with cost ell=a+1, the weighted discount relative to the parent is lambda^(-ell) w_j/w_i. The first two ports have effective exponent lengths (3,4), (7,2), or (5,6) in the three allowed phases, up to swapping order. Specifically n mod9 1 or 2 gives (3,4); 4 or 8 gives (7,2); 7 or 5 gives (5,6). The last pair is weakest: lambda^-3+lambda^-4>=lambda^-5+lambda^-6; also lambda^-7+lambda^-2>=lambda^-5+lambda^-6, equivalent to 1+lambda^5>=lambda²+lambda, true for lambda>=1 by lambda^5-lambda²>=lambda-1. Thus through all repeated six-clock periods the weighted discount sum is at least

    (lambda^-5 + lambda^-6)/(1-lambda^-6).

This equals one at precisely lambda^6=lambda+2. The strict inequality holds for every lambda below that root. For example lambda=6/5 requires only the first three periods (six outgoing odd-predecessor choices): the minimum discount sum is >1.06615, with actual ordinary costs at most 19.

## Converting the variable clocks to a uniform ball count

Choose a positive odd 3-unit off a directed cycle. Its full U-backward tree is genuinely a tree: every odd descendant has a unique forward U path, the root cannot be revisited, and distinct immediate children have disjoint descendant sets. Each child retained by the table is such a descendant. No general convergence hypothesis is needed; if an odd unit is on a cycle, at most one of its infinitely many odd inverse children is on that cycle, so choose an off-cycle child.

For every lambda<lambda_* take K large enough that

    (lambda^-5+lambda^-6) sum_(j=0)^(K-1)lambda^(-6j) >= 1.

Keep only K periods at each node, so the largest ordinary macro-edge length is L=6K+1. Write N_R(n) for the number of odd tree descendants reachable in total ordinary reverse cost at most R (including n). For R<L, N_R(n)>=1. Set c=lambda^(-L)/max(w_1,w_2)>0. Then for R>=L the disjoint-child recursion and induction give

    N_R(n) >= sum_child N_(R-ell)(child)
           >= c lambda^R sum_child lambda^-ell w_child
           >= c lambda^R w_parent.

Thus the estimate holds uniformly for every odd 3-unit off a cycle, at every radius R. All these descendants are vertices of the original ordinary ball, no need to assign distinct geometric clocks or assume internally disjoint ordinary subdivision paths.

For an arbitrary positive root, first move forward through powers of two to an odd number; if it is divisible by 3, take its odd step and halve until odd. This lands at an odd 3-unit. If that vertex lies on a cycle, take one off-cycle odd inverse child. This gives a finite offset depending on the chosen root, yielding the asserted c(root,lambda). Taking liminf of log ball size divided by radius, then lambda up to lambda_*, proves the rate.

## Metric consequence

For a target metric with ball bound A(1+r)^d, let D_R be the largest edge-image length among source edges needed to reach the above witness within ordinary radius R. Injectivity gives c lambda^R <= A(1+R D_R)^d, hence D_R >= ((c/A)^(1/d)lambda^(R/d)-1)/R. A fixed bounded multiplicity divides c by that multiplicity without changing the exponent. Uniform point separation in Euclidean space gives the same packing bound. S140's proper induced unit-distance placement avoids this because its nonadjacent points can become arbitrarily close; there is no contradiction.

## Archive crosswalk and next target

* [THM-4754 3-adic Sierpinski–tournament Collatz midpoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4754-three-adic-sierpinski-tournament-collatz-arc-flip-steiner-midpoint.md): the source's marked three-adic port selection is exactly what lets an inverse branch retain its mod3 type after consuming precision.
* [Collatz six-cycle hexagon motifs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_coherence_20260930_trichotomy_hexagon_motifs.md): multiplication by two on units mod nine gives the repeating six-clock; this proof uses it as a weighted inverse branching clock rather than a Euclidean hexagon.
* [Collatz fusion helpers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_fusion_helpers_20261005.md): a six-exponent increment acts on the numerator by 64; the infinite port series here makes that increment an exact geometric discount.
* [Peer general composite comb probe ladder](https://github.com/eliottcassidy2000/each-problem/blob/main/research-ledgers/nemenyi-math-explicit-session-circular-20261223.md): named prime-coordinate sidecars cannot generally be collapsed to aggregate length; the two-type potential here preserves precisely one useful coordinate.

Next: retain more 3-adic digits while explicitly pricing each division's consumed digit. That may raise the guaranteed growth rate, but inverse abundance alone will never establish uniform positive descent.
