# Order-eight triple observer: the ascending side is forced into a 13-cube

Consider F_T(x), the Hamilton path polynomial by number of label ascents, from the [four-observer dictionary](https://github.com/eliottcassidy2000/each-problem/commit/8822124e335c38c31bde998931738e674f411b26). Any order-eight collision with unequal F_T and identical evaluations (2,ω,τ) can be oriented high-minus-low so that the difference has coefficient vector
```
(0,2,3,4,−1,−1,−2,1).
```
This is x(x−2)(x²+x+1)(x³−x²−x−1). The high side has its unique all-ascending Hamilton path, so 0→1→⋯→7 is forced. The positive increment of two at degree one has a stronger consequence: in the presence of those seven arcs, the only two *possible* one-ascent paths are
```
6 4 2 0 7 5 3 1
7 5 3 1 6 4 2 0.
```
Indeed such a path consists of two decreasing runs. Any consecutive labels i,i+1 would be adjacent within a run if they belonged to that same run, contradicting the forced arc i→i+1. Hence run membership along the labels alternates, and each of the two orders of those runs fixes one path.

Nonnegativity forces both paths to occur on the high side and none on the low side. Their union fixes six distance-two descending arcs and two ascending bridges, in addition to the seven consecutive ascending arcs. Thus the high side lies in a *specific 13-cube* of 8,192 labeled boards, not in the full 2^28-board family or even the 2^21-board asc-chain family. Every board in the 13-cube is strong: the forward chain links the vertices in increasing order; 7 reaches 1 by the odd descending rail, then 1→6 reaches the even rail down to 0. All candidates for the other side must satisfy F_0=F_1=F_7=0 (the high side cannot have an all-descending path either). Precisely 4,156 distinct shifted profiles occur on the high side; they are all nonnegative and their required coefficient of x^6 lies between 4 and 21. The count is of candidate polynomials, **not** of realized collisions.

For reproduction, set the prescribed arcs, enumerate the 13 free bits, and for each board count all eight-label paths by number of ascents. An explicit coefficient generator is DFS(i,R,k), extending from current vertex i to each outneighbor j in the unused set R and incrementing k by [j>i]. Start at each singleton with k=0 and add one to coefficient k exactly when R empties. Subtract the displayed difference vector from each high profile and take distinct vectors; no canonical graph quotient is taken. For the low side, the degree-six paths have two increasing runs: each missing consecutive ascending arc again forces its two endpoints into different runs. This gives an independent useful candidate filter without treating the labels as freely permutable.

Three archive lenses: [the rooted Walsh formula correction](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0) separates end-mark constraints from scalar weights; [two definitions of the blue flip](https://github.com/eliottcassidy2000/math/commit/6b4e23170f7a6de6fe439a9da410205e91b7aeaf) cautions that a label change is not a one-arc move; [the Kronecker transfer crossing count](https://github.com/eliottcassidy2000/math/commit/e708f5c71c9c53da097e686ca2d315866e9a7cc3) motivates counting only actual boundary-crossing patterns, here the two decreasing-run orders. This reductions note leaves matching the low side open.
