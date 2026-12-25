# KPS S17: real-rootedness does not imply deletion interlacing

Source [KPS S17](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917) reports zero observed failures of interlacing. Even restricting to real-rooted pairs of full directed odd-pack polynomials, deletion interlacing fails.

Explicit tournament adjacency (row beats column, zero-based):
```
001101000
100100000
010010100
001001110
110101110
011000011
110001010
111000000
111110110
```
P(z)=1+328z+124z²+3z³, Q(z)=1+71z+26z² for deletion of site 0. Parent cubic discriminant 1225330509>0; child quadratic discriminant 4937>0. Both have exclusively negative roots since coefficients positive. The remainder of P modulo Q is (7869z−2335)/676, strictly negative at both roots of Q. Interlacing requires the parent cubic to be nonnegative at the smaller child root and nonpositive at the larger (for the usual alternating order of 3 simple roots and 2 simple roots). Therefore the child is not interlacing, despite all roots real. This is strictly stronger than using a parent with nonreal roots.

Replay using exact integers: for every start a, DFS over simple directed paths whose further vertices are >a. At odd path lengths ≥3 with last vertex beating a, increment C[visited_mask]. This counts each directed odd cycle exactly once up to rotation. For every subset S DP by least site b:
F[S]=F[S−b]+ z sum_{U⊂S, b∈U,|U| odd≥3} C[U] F[S−U].
Direct enumeration also sums C[U] for singleton cycles, C[U]C[V] over unordered disjoint pairs, and triple products over unordered disjoint triples (at most three cycles fit); both procedures gave the above coefficients. Exact remainder calculation substitutes z²=(-71z−1)/26 and z³=(5015z+71)/676.

More generally for a real-rooted cubic P=1+cz+bz²+dz³ and real-rooted Q=1+Cz+Bz² with positive coefficients and simple roots, the remainder is
[(B²−bB+dC)+(cB²−bCB+d(C²−B))z]/B².
Testing its signs at the two negative Q roots is a complete interlacing criterion; the discriminants alone cannot read the orientation. This parallels [the old signed overlap bank](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), where the extra named relation matters after scalar counts. It does not refute the peer's [claw-free depth-two mechanism](https://github.com/eliottcassidy2000/each-problem/commit/8d2741c6033df81167423b6fa2893818f9499c20); this parent has depth three.
