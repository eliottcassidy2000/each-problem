# D4 antipodal cover and its triality triple obstruction (S179)

[Archive S179](https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e), actual script and output read. The source's 192 edge calculation uses absolute inner product, whereas the 24-cell uses positive inner product +1 on unnormalized roots. Correct count 96. The following is a structural explanation, not a claim of triality symmetry on the tournament class graph (whose K4-minus-edge degrees prohibit a permutation of three arbitrary classes).

Take the 12 antipodal D4 root lines, represented by e_i±e_j for i<j. Two lines are adjacent iff their supports share exactly one coordinate. Group them into three orthogonal frames of four lines indexed by perfect matchings 01|23,02|13,03|12. Lines in distinct frames share exactly one coordinate; within each frame their inner product is zero. Hence the quotient graph is K_{4,4,4}, has 48 edges, and the 24-cell graph is its signed double cover, with edge sign given by the representative inner product (+1 or -1). For each quotient edge there are exactly two lifts satisfying positive inner product. This explains exactly the distinction between 96 edges and 192 pairs with absolute inner product 1.

For a triple of lines, one in each frame, the product of the three inner products is invariant under sign choices. It lifts to two triangles iff the product is +1 and to a single hexagon iff -1. Order lines within each frame by the first pair plus, first pair minus, second pair plus, second pair minus. The unique negative-index table in the third frame for each pair of indices in the first two frames is
3 2 1 0
2 3 0 1
1 0 3 2
0 1 2 3
i.e. c=3 xor a xor b. This follows either by the literal signed-coordinate product or enumeration of all 64 triples. Thus the negative triples form the Latin square of the Klein four group: 16 negative triples versus 48 positive, hence 96 triangular faces of the 24-cell. Every triple selects three roots with 3x3 Gram determinant 2+2s, where s is product of the inner products, so negative triples are precisely rank-two dependencies and positive triples are independent. This orthogonal-frame triple register gives an actual marked ternary relation from the 24 roots, not a mere common number with 24 transitive labelings.

The source's Eulerian recurrence also has its base-case order reversed: check n=0,k=0 before k>=n. The correct first nontrivial h-vectors are (1,1), (1,4,1), (1,11,11,1), (1,26,66,26,1); its zero output is a code error. The score zonotope volume n^{n-2} uses lattice covolume normalization, not Euclidean volume or factorial-normalized volume. Neither this nor the signed root double cover makes G5 an icosahedron.
