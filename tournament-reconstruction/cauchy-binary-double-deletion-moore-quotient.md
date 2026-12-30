# Binary double-vertex deletion: one-bit-near-optimal all orders, exact through order eight

Follow-up to [the common tournament residual theorem](https://github.com/eliottcassidy2000/each-problem/commit/6d270df9c5cd6ce12b87bda9fe630c27ac8f2e0e). Literature audit: Yohananov–Yaakobi, [Codes for Graph Erasures](https://arxiv.org/abs/1705.02639), uses edge labels *including loops*. The recent [Binary Multiple-Node-Erasure-Correcting Codes over Complete Graphs](https://arxiv.org/html/2609.01474v1), theorem 17, supplies the ordinary-edge Moore skeleton over an affine frame. For tournaments there are no loops, so its two-layer version already costs at most one bit above the loopless Singleton bound at every order. We make its one-dimensional compression test explicit and supply finite witnesses; this is a deduction/extension of that source, not a claim of new Moore skeleton construction.

Let m=n−1, F=F_(2^m), and A={a_0,…,a_m} an affine frame over F₂ in F (take a_0=0 and the other points a basis). The binary check column on unordered edge ab is
    h_ab=(a+b, a²b+ab²)∈F².
The ambient dimension is 2m while each two-star erased set has 2m−1 edges. A syndrome quotient by a line K=<z> reduces the cost from 2m to the optimal 2m−1 iff z lies outside every two-star edge-column span.

## Explicit trace criterion
The span of columns through a is the graph of L_a(x)=a²x+ax², because their first coordinates a+b form a basis of F. For distinct a,b let δ=a+b. The combined two-star span consists exactly of (u,v) satisfying
    Tr_{F/F₂}((v+a²u+au²)/δ³)=0.
Indeed the sum of two graph subspaces consists of (u,L_a(u)+[L_a+L_b](x)), with x ranging over F. The second term is δ²x+δx²=δ³[(x/δ)+(x/δ)²]. The F₂-linear map t↦t+t² has kernel F₂ and image the trace-zero hyperplane by rank-nullity. The span dimension is 2m−1, so all 2m−1 distinct erased-edge columns are independent (equivalently the source theorem for ρ=2).

Consequently a common 1-bit quotient z=(u,v) exists in this skeleton **iff the binary affine linear system**
    Tr((v+a²u+au²)/(a+b)³)=1          for every a≠b in A
is consistent. This is an exact necessary and sufficient test for puncturing the check space by one line, not a test for all possible optimal graph codes. It is linear over F₂ in the unknown pair (u,v), including the Frobenius term u². For any solution, projection away from <z> keeps all two-star blocks injective and gives a fixed tag of exactly 2n−3 bits which reconstructs every named card deleting two vertices. Without a solution, the unprojected skeleton still costs at most 2n−2 bits.

## Certified frames
Integer labels here are bit masks of the polynomial-basis coefficients. For each row use the indicated irreducible modulus P over F₂, an affine frame containing zero, and line z=(u,v). We independently checked the frame rank and the rank of every erased-star block augmented by z; they are m and 2m respectively.

| n | P (mask) | frame A | z | augmented checks |
|---|---:|---|---|---:|
| 5 | 19 | 0,1,8,12,3 | (1,12) | 10 |
| 6 | 37 | 0,1,16,20,3,9 | (5,14) | 15 |
| 7 | 67 | 0,1,13,43,48,5,50 | (15,48) | 21 |
| 8 | 131 | 0,1,10,114,34,38,102,3 | (100,43) | 28 |

Thus the full binary tournament common residual tariff for two named deletions is exactly 2n−3 bits for n=3..8. At n=3 the sole remaining vertex carries no arc bits, so all three bits are necessary and sufficient. At n=4 the remaining two vertices carry one known bit; quotient by the all-ones edge vector gives an optimal five-bit syndrome since a board and its full converse differ on every surviving edge. These witnesses also apply to arbitrary directed orientations on the fixed labeled complete graph.

Replay: construct all edges h_ab via polynomial multiplication mod P, pack (x,y) as x+(y<<m); pack z likewise. For each pair of erased vertices gather the columns whose endpoints meet the pair, append z, perform ordinary binary Gaussian elimination and verify rank 2m. This checks 74 augmented blocks across n=5..8. As a separate exploratory search, the standard polynomial basis frame had no consistent quotient for m=5..18 with the first irreducible moduli tested, but searching other frames found the displayed solutions; failure of one frame is not a universal obstruction. Seeded trials at n=9..11 did not produce a solution, and no impossibility is asserted there.

Three archive lenses: [binary cut/cycle non-splitting](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [four-way valuation budgets](https://github.com/eliottcassidy2000/math/commit/94d91d88447db1384d73de8128af4ce307730251), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). Compare the peer's all-rank quotient chart and the source's ordinary-edge Moore construction: a one-dimensional common quotient must miss *every* named two-star span. The all-order optimal binary loopless code remains separate from the graph-with-loops literature and from unlabelled tournament reconstruction.
