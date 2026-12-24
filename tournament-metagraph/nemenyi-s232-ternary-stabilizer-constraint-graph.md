# Exact pointwise stabilizer in the small-signature chamber (S232)

Source [S232 orbit transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/orbit_transfer/PROOF.md), pointwise prefix stabilizers and their death with <=2 unused vertices. New all-order exact solver when each unused-vertex signature class has size <=4, and optimal additional marks. This concerns the FULL pointwise stabilizer in Aut(T); an arbitrarily chosen subgroup may impose further global constraints.

Fix a named set S (e.g. used vertices of a directed prefix). Partition unused vertices by their binary adjacency word to S. Every pointwise automorphism preserves each class. On a class of at most four vertices, the internal tournament automorphism group is either trivial or C3 (a cyclic triangle, possibly with a fixed fourth vertex): no even-order automorphism group of a tournament, and an order-three permutation on at most four vertices rotates the three moved names. Thus all nontrivial coordinates are x_i in F3, one per rotatable triangle, with all other vertices fixed.

Every interface between a rotatable triangle and fixed vertex either permits all three shifts (constant incidence) or pins x_i=0. Between two rotatable triangles (vertices indexed cyclically) let M be their 3x3 binary arc matrix. The allowed shifts form the subgroup
L(M)={(a,b): M_(u+a,v+b)=M_(u,v) for all u,v in F3}.
It is a linear subspace of F3². The only possibilities and their exact counts among the 512 matrices:
- full plane: 2 constant matrices;
- zero: 486 matrices;
- four possible one-dimensional subspaces, each with 6 matrices: two axes, and the lines b=a and b=-a.
Proof: invariance under a nonzero direction partitions 9 sites into 3 translation orbits, yielding 2³ boards; remove the 2 constant ones. Two independent nonzero directions imply constant, so the four lines' six nonconstant boards are disjoint. This gives 512-2-24=486 zero.

Convert full planes to no constraint, zero to pins of both vertices, axes to a pin of one vertex, and non-axis lines to signed edges x_j=±x_i. The resulting signed graph may have multiple connected components and inconsistent cycle products. Each component touching a pin, or with a cycle sign product -1, contributes only the zero vector; any other component contributes exactly one F3 coordinate (propagate any initial value along a spanning tree, consistency on every extra edge). Consequently the full pointwise stabilizer is C3^k where k is the number of unpinned balanced components. This is exact, because the selected shifts preserve every arc within classes, to S, and between classes; conversely every pointwise automorphism had to be one of these shifts.

## Optimal next marks and physical realization

A single added mark on ANY of the three moved vertices of ANY triangle in an unpinned balanced component eliminates its sole coordinate, and cannot eliminate a coordinate in a different component. So exact minimum additional named vertices to kill the stabilizer is k. The full action on the moved set of each surviving component is semiregular, its support size s_i=3 times the number of triangles. A random additional m-subset of the N unused vertices kills every coordinate with probability
sum_{J subset [k]} (-1)^|J| binom(N-sum_{i in J}s_i,m)/binom(N,m).
This retains shared component support, rather than pretending individual rotations independent conditional on a fixed mark count.

Conversely every signed constraint graph with specified pins is realizable. Use one triangle for each variable and a fixed named signature bank of ceil(log2(k+1)) vertices for k variables plus a distinguished extra singleton. Choose distinct adjacency-to-bank words for these groups. For each signed edge choose the nonconstant board 1[v=±u] (gives exactly corresponding diagonal subgroup); for absent edge choose constant arc matrix. Toward the extra fixed singleton use nonconstant incidence exactly for pinned variables. Give the signature bank any tournament; it is fixed pointwise. All resulting arcs specify a literal tournament; no unwanted interclass permutation can occur. This establishes sharpness, including negative-cycle annihilation. The signature bank need not be a directed prefix for the realization assertion; choosing a transitive bank makes it one.

Checks: all 512 binary pair boards directly compared against all 9 translations, line counts as above. 5,832 three-triangle constraint networks from nine representative boards including constant, row/column, diagonal and zero, all eight pin masks; graph prediction 3^k versus direct 27-shift enumeration, zero disagreements.

Historical roots: S232 stabilizer-corrected prefix transfer, S193 ternary wreath budget, S226 nested observation lattice; the new ternary rotation graph is an exact small-interface analogue of Parmenides's signed kernel, and KPS's S232 integer packing character retains the actual orbit lengths, whereas here the signed chart identifies which orbits can still rotate jointly. No total-count completeness claim.
