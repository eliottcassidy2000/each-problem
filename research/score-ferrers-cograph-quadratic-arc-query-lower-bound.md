# Exact Score–Ferrers repair needs quadratic queries even with signed scores and a cograph promise

The [cotree repair algorithm](https://github.com/eliottcassidy2000/each-problem/commit/711f0f02e6c630a3d3cbe5df064235c51c6a3b58) optimizes from a supplied zero graph and signed scores. It asks whether a substantially smaller named-pair/score bank can certify its input decomposition. In the adaptive pair-query model, even with the entire signed score vector given for free, in the worst case **Ω(n²)** queries are necessary. This holds even to return the optimal error without reconstructing the graph, and even under the promise that the zero graph is a cograph. When n=3^r≥9, the exact deterministic lower bound here is n(n−1)/6 queries.

## Quadratic indistinguishable alternatives

Use points of F₃^r as the names. Every unordered pair lies on exactly one affine line of three points. Orient each line as a directed triangle, independently. The line triangles partition all unordered pairs, there are n(n−1)/6 of them, and every vertex gets one incoming and one outgoing arc on each incident line. The parent report has no zeros and signed score zero at every vertex.

For each line, make a comparison report by changing precisely its three directed entries to zero. The signed scores are unchanged, and the zero graph is one K₃ plus isolated vertices, a cograph. On the parent transcript, a deterministic adaptive procedure must query at least one pair of each line; if it misses a line, its entire transcript is identical on the corresponding changed report. This already applies to distinguishing empty from nonempty zero graph.

For optimization use the source identity 2E(A)=2m−k(n−k)−Σ_(i∈A)s_i+3e_Z(A,V\A). The parent optimum is m−floor(n²/4)/2. After erasing a line, m drops by three. A balanced cut can place the line wholly in one side, so its zero penalty is zero; no cut can do better than the balanced k(n−k) bound. Hence the optimum drops by exactly three. Thus a procedure that returns only the optimum value must still hit every line. The same is true of a procedure required to output the exact zero cotree, but this argument does not lower-bound finding just one feasible or approximate repair assignment.

## All sizes and randomized algorithms

For n not a power of three, take N to be the largest power of three ≤n and use the same construction on N old vertices. Make all pairs involving the n−N new vertices zero. The zero graph is obtained by joining a clique of new vertices to the old zero graph, hence stays a cograph after any one line is erased. The score vector stays zero. For fixed old/new cut cardinalities, the penalty involving new vertices is independent of which old vertices lie on which side. One side of the old cut has at least three places, so it can hold the erased line, incurring no extra penalty. The optimum again drops by exactly three. This gives deterministic lower bound N(N−1)/6=Ω(n²). Reading every pair is a matching upper bound in order of growth.

For a randomized algorithm with success probability ≥2/3 on every input, couple its internal randomness on the parent and on the report with one specified line erased. With probability at least 1/3 both outputs are correct, and must then be different. This requires hitting that line on the parent transcript. Summing over all pair-disjoint lines yields expected cost at least N(N−1)/18 on the parent. Thus the lower bound is not an artifact of deterministic comparison order.

The score in this statement is precisely the signed difference out_D−in_D. If the separate in- and outdegrees, or the global nonzero pair count m, are supplied, this particular empty-versus-erased pair no longer has the same side information. The result addresses the source's signed score register, not those stronger oracle models.

## Source bridges

- [Determinant versus score](https://github.com/eliottcassidy2000/math/commit/ed74aa2a562531d99ac74a3d98be79385ed0ba9c) separates two scalar observers; here even the complete named signed scores miss an independent family of zero switches.
- [Merged observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a) motivates stating precisely which side information is free.
- [Fibonacci K₄ matchings](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac) retain a literal edge partition; the affine lines here make each pair pay for at most one hidden alternative.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) distinguishes the observation budget from the algorithm once its input is supplied. Compare the [transitive comparison certificate](https://github.com/eliottcassidy2000/each-problem/commit/2adad111dc1ea4a002c5c92e79305134313ce63d), where the missing physical mark is the direction of a long arc rather than a balanced zero switch.

This is a query lower bound, not a time lower bound once the zero graph is given, and it does not imply a Chan–Pak or Erdős #151 obstruction.
