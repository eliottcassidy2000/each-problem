# Math transfer 23–25: order nine with a live third packing layer

- [23 / Opus S4d](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f) replaces a coarse signed split by a named-coefficient comparison. This motivates keeping the entire flip vector.
- [24 / Opus S5](https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b) records subset-convolution connections and conjectures global claw-freeness/perfectness, neither of which follows from its small samples. The previous induced pentagon disproves perfectness. An induced claw already occurs on nine vertices: orient three disjoint blocks as directed triangles and also orient a transversal triangle with one point from each block. The three blocks are the leaves and the transversal is the hub; the required edges are disjoint as pairs.
- [25 / Opus S5b](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3) identifies the first-step/continuation coupling that prevents a naive named-coefficient factorization.

## A structured full order-nine census

Take three labeled triples indexed by g=0,1,2, with internal points x mod 3. Give each triple either directed cyclic orientation (bits g). For each ordered group pair g<h (lexicographically), choose three bits describing whether (g,x)→(h,y) at each difference y−x mod 3. The bit labels start at 3 and take increasing group-pair order and difference order. This is 2^12=4,096 actual tournaments and permits three disjoint triangles.

The 4,096 boards yielded 1,831 distinct labeled flip vectors and 2,265 repeats. Every repeated vector had identical Hamilton height, every odd cycle-length count, and every packing-polynomial coefficient. This is a family result, not all order nine. In contrast height alone fails sharply: codes 8 and 9 both have H=135 but inventories (c3,c5,c7,c9)=(9,6,0,0) and (9,12,0,0); their packing polynomials are

    1+15z+18z²+4z³     and     1+21z+21z²+z³.

The maximum triple coefficient in this family is 37, attained for code 448. Its inter-group orientation is a full directed three-cycle and each group is a directed triangle: the triple packs are either all three internal triangles (one) or three transversal triangles (3!²=36). A pack using an internal triangle cannot use a transversal at all.

## Exact read method

For subsets S, compute L_i(S) and R_i(S), the counts of paths ending and starting at i. The hypothetical number of paths using a directed arc i→j (whether currently present or not) is

    W_ij = sum_{S containing i and excluding j} L_i(S) R_j(V minus S).

This involves no hypothetical flip in either summand, since i,j are split. The real vector coordinate of the edge ij is W_ij−W_ji if it points forward, and the opposite difference otherwise. This obtains the full vector from just two subset passes plus the cut contraction. Independently enumerate all odd cycles by their smallest starting vertex; store each support multiplicity and sum products over disjoint supports. At order nine the triple layer is automatically three triangles; enumerate it once by the ordered complementary support. All 4,096 packing evaluations at z=2 agreed with the separately computed H, including codes 8, 9 and 448.

This supplies the requested next-order test for [the seven-vertex census](https://github.com/eliottcassidy2000/each-problem/commit/982a0387288d496c265d2a68147a7d55f4a5dd3d). [Peer S6115](https://github.com/eliottcassidy2000/each-problem/commit/9b22a94076269a344f27c121a48295f9263e29f5) likewise isolates a collision in a named 4,096-word architecture; its scalar result concerns a different family. Here it is the path-height read, not the exact labeled gradient, that collides.
