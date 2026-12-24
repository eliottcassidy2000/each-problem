# The reflected odd/even fold has a stabilizer polynomial and cubical fibres

Use the [named-reflection odd/even carrier](https://github.com/eliottcassidy2000/each-problem/commit/5e3104897d4168ce32731b263fe2ab5f1948a10f). Fix an even carrier B with m pairs, reflection a and named centralizer C acting on pair labels. An odd lift corresponds to a subset X of flipped pair arcs. Ordinary isomorphism among these lifts is exactly C-orbit equivalence: given an isomorphism not respecting the two reflections, conjugate it in the target automorphism group to match them (the odd-order conjugacy calculation in the source). Then it folds to an even centralizer element. For an odd class represented by X, its reflection-fixed mask count is G(B)·|C X|.

## Full refined polynomial

For H≤C define F_H(t)=∏_{O∈H\[m]}(1+t^{|O|}), the weighted count of subsets fixed by H (one factor per H-orbit in the label set). Let E_H(t)=Σ_{K≥H} μ(H,K)F_K(t), using the Möbius function of the actual subgroup lattice. This counts subsets with stabilizer exactly H, since F_H=Σ_{K≥H}E_K. Therefore

    P_B(t,z)=Σ_{H≤C} E_H(t) z^[C:H] / [C:H].

This is the ordinary-class polynomial: the t degree is the number of flips and the z degree is the multiplier of G(B). Each orbit is divided exactly once in total, even when its stabilizers are noncentral conjugates. Summing over H with the z marker omitted recovers ordinary weighted Burnside. The individual-element cycle index suffices for the weight-only polynomial; subgroup orbit partitions supply the simultaneous fixed-set data for this refinement.

For literal fixed cut masks, choose the first-half path for an even fixed mask (path normalization fixes its positions). Insert the odd center. Each mirrored pair contributes exactly one unconstrained arc bit, giving one m-cube over that fixed even mask. Between two reflection-fixed path-coordinate masks, a one-arc edit must edit a reflection-fixed pair, otherwise its distinct reflected arc also changes. The only such arcs are the m internal pair arcs. Thus the entire one-bit graph on the odd fixed masks over B is a disjoint union of G(B) copies of Q_m, before identifying ordinary odd classes. This asserts nothing about edges permitting a different path re-rooting. In the quotient identified by odd classes the vertex-size label is |CX|; the actual one-bit incidences still need the action on cube edges.

## Explicit independent and synchronized components

Construct an even carrier with winners W=(i,j), i in [r], j∈Z/3, with a reversed copy L of losers paired by a. W is the ordinal sum of r directed triangles; the opposite orientation on L is forced. Normally W beats all L. Pick a simple graph J on the triangle indices and, for each edge {i,i'}, reverse the cross arcs W_(i,j)→L_(i',j) and W_(i',j)→L_(i,j) for each j. This preserves the anti-involution and keeps the named winners. The centralizer preserves W and its ordered SCCs, so its action is a rotation in each triangle. The cross matching on an edge of J forces the two rotation exponents equal; equality suffices. Consequently C=(C₃)^(number of components), each factor acting simultaneously on the triangles of its component.

In these examples write u for the 3-adic exponent of the orbit size, so independent factors multiply polynomials. A connected component with b triangles contributes

    (1+t³)^b + (u/3)·[(1+t)^(3b)−(1+t³)^b].

At r=2, the independent and matched versions give 4+8u+4u² and 4+20u respectively at t=1. Both have 64 named odd lifts; they have 16 versus 24 ordinary lift classes. The coefficient counts follow from the elementary rotation action, independently of computing h_a. For general partitions the whole polynomial is a product of these factors.

Three cross-archive controls: [S147's literal cut components](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S147.md) motivate recording which indices synchronize, not just counting seams; [S190's planar port kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S190.md) motivates retaining endpoint incidence after a scalar count; [S236's port-orbit rays](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S236.md) distinguish a composition law from unconstrained realizability. The [atlas's tournament edit cube](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/tournament-edit-cube/archive-notes.md) is the unrefined setting: the fixed reflection identifies which axes can be traversed without leaving the fold fibre.
