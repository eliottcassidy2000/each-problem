# S79 thirty-edge trinity: a literal common A5 torsor and 15-axis quotient

Source [thirty_edge_trinity.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/thirty_edge_trinity.py), 17,092 characters fully read. It observes that icosahedron, dodecahedron and Johnson graph J(5,2)=L(K5) each have 30 edges and full automorphism-group order120. Their full groups are not all isomorphic; nevertheless there is an exact common **marked A5 edge action**, stronger than the equality of cardinalities.

## Directed edges form the same regular A5 set

The rotation group of the icosahedron/dodecahedron is A5. It is transitive on vertices, and each vertex stabilizer acts transitively on its neighbors cyclically (order5 or3); thus it acts simply transitively on the 60 directed edges of either polyhedron. Duality supplies a direct edge correspondence.

For J(5,2), a directed edge is ({a,b},{a,c}) for three distinct labels. The remaining labels d,e can be ordered uniquely so (a,b,c,d,e) is an even permutation of (1,2,3,4,5). Thus the A5 action on these 60 directed edges is again regular.

In each of these regular actions edge reversal is an equivariant fixed-point-free involution, so after choosing a reference directed edge it is right multiplication by a nonidentity order-two element t of A5. All such elements (double transpositions) are conjugate. Therefore all three directed-edge sets are A5-equivariantly isomorphic WITH reversal preserved. The number of such equivariant bijections between any two is |C_A5(t)|=4: choose the target of one base edge, and reversal compatibility restricts to a coset of the Klein four centralizer. After forgetting orientation there are exactly |N_A5(<t>)/<t>|=2 equivariant edge bijections.

## Antipodal edge pairs yield the exact same fifteen involutions

Central inversion of either polyhedron is an A5-equivariant, nontrivial involution on undirected edges. In the Johnson graph there is a literal analogous opposition: for edge ({a,b},{a,c}), replace the two off-center labels b,c by the complementary two d,e, giving ({a,d},{a,e}). This is well-defined without orientation, fixed-point-free, and even S5-equivariant. The A5-equivariant automorphism group of its edge set is N_A5(<t>)/<t>=C2, so this opposition necessarily matches geometric antipodes under every equivariant edge bijection.

The quotient has 15 elements, identified with the conjugacy class of double transpositions in A5:
    ({a,b},{a,c}) modulo opposition -> (bc)(de).
Equivalently it is A5/C_A5(t)=A5/V4. In the polyhedra it is the set of axes through the midpoints of opposite edges, each carrying its half-turn. In the Johnson graph it is a partition of four labels into two disjoint pairs with one fixed label. The common directed-edge torsor is therefore a literal four-sheet regular carrier over this marked 15-axis quotient.

The full geometric symmetry group A5×C2 acts on the thirty edges by A5 and opposition. The full Johnson S5 action adds an odd relabeling rather than central inversion; its S5-equivariant opposition gives a larger edge-register action S5×C2 containing both groups. Here opposition is not itself induced by an S5 label permutation: it commutes with S5, whose action is faithful and center is trivial. Thus there is no identification of their original full automorphism groups, nor of adjacency incidence in the three original graphs.

## Common +/- opposition representation

The common rational thirty-edge permutation module is Ind_(<t>)^A5 1. The plus opposition part is Ind_(V4)^A5 1 of dimension15; its complement has dimension15. For the usual A5 irreducibles of dimensions 1,3,3',4,5, the involution character values are 1,-1,-1,0,1. Taking fixed vectors under <t> yields multiplicities (1,1,1,2,3), whereas averaging over V4 yields (1,0,0,1,2). Hence
    plus = 1 + 4 + 2*5,
    minus = 3 + 3' + 4 + 5.
This common marked edge action is quite different from a direct correspondence of the three vertex sets (sizes12,20,10). It does not by itself imply E8 shell or McKay correspondence, or any tournament count. In particular A5×C2 and S5 are nonisomorphic (different centers); neither is the binary icosahedral group simply because its order is 120.

S79 partial: five of ten original scripts fully read. Cursor not advanced.
