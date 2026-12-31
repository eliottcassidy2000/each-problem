# The marked Petersen/K5/K3,3 spectral triple has a unique integral line-graph conference rung

This develops the user's graph research themes through [the October exact Pythagorean synthesis](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/graph_pythagorean_20261018_synthesis.md) and [the repaired 12-node square-sum forest](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/henriksson-square-sum-345-node-to-edge-transport.md). The known graphs have Seidel radii 3,4,5, and the archive has an infinite spectral unit-gap spine. The stronger literal edge-to-node geometry is much more rigid.

## Theorem

Let G be a finite simple graph with m>=1 edges, ignoring isolated vertices. Write L(G) for the line graph and S for the Seidel matrix of the graph consisting of L(G) and one distinguished isolated vertex. Then

    S²=m I

holds if and only if G is K2 (m=1), C5 (m=5), or K3,3 (m=9).

Thus among nontrivial rungs with integral radius sqrt(m), only K3,3 survives. In the archived odd-radius conference spine t>=3, the t=3 rung is the unique one that admits this literal isolated-marker plus line-graph realization. This is not a claim that the infinite spectral Pythagorean spine fails.

## Proof

Let B be the unsigned vertex-edge incidence matrix of G. Its Gram matrix is B^T B=2I+A_L; the line-graph Seidel matrix is C=J+3I−2B^TB. In the isolated-marker chart,

    S = [[0,1^T],[1,C]];
    S² = [[m,1^T C],[C1,J+C²]].

The conference identity is equivalent to C1=0 and C²=mI−J. Thus L(G) is regular of degree (m−1)/2. For m>1, the spectrum of C on 1-perp consists of +sqrt(m) and −sqrt(m), equally often (trace C=0); on the constant direction C is zero. Since B^TB is positive semidefinite, C has Rayleigh quotient at most 3 on 1-perp. Hence sqrt(m)<=3 and m<=9. The degree must be integral and m(m−1)/2 even (twice the number of edges of the regular line graph); thus m≡1 mod4. It follows that m∈{1,5,9}. The m=1 case is the two-vertex Seidel swap.

For m=5, L(G) is connected 2-regular, hence C5. Connectedness follows because any vector constant on one component and orthogonal to the all-ones direction would give adjacency eigenvalue 2, whereas on 1-perp the two eigenvalues are (−1±sqrt5)/2. For each edge uv of G, deg u+deg v=4. If any edge has degrees (1,3), connectedness forces G to be that star, which has three edges, not five. Thus G is C5. Conversely C5 has the stated Seidel spectrum and C²=5I−J.

For m=9, L(G) is connected 4-regular by the same eigenvalue test: adjacency restricted to 1-perp has eigenvalues 1 and −2. Every G-edge has degree sum 6. In a connected component degrees must alternate d,6−d along edges. A non-cubic such component is bipartite semiregular of type (1,5) or (2,4). Its edge number is divisible by both shore degrees, impossible for 9. Hence G is 3-regular on six vertices. Also H=L(G) satisfies A_H²=2I−A_H+2J, by substituting the Seidel expression, or by its eigenvalues 4,1,−2. An adjacent pair of H vertices therefore has exactly one common neighbor. Two edges of G sharing a vertex already have one other edge incident there; a triangle in G would provide a second common neighbor in H. So G is triangle-free. A simple cubic graph on six vertices has a 2-regular complement, either C6 or two C3's. The complement of C6 has triangles; the complement of two triangles is K3,3, the only permitted graph. Conversely L(K3,3) is the 3×3 rook graph. Its Seidel matrix kills 1 and has ±3 each with multiplicity four, giving S²=9I.

## Quantitative obstruction for the higher unit-gap spine

For *any* m-edge graph, on the codimension-two subspace {(0,x): sum x_i=0} in the isolated-source chart the Rayleigh quotient of S is <=3. By min–max, the third-largest eigenvalue of S is at most 3. A symmetric conference matrix Q of order m+1, m>=5, has positive eigenvalue sqrt(m) with multiplicity (m+1)/2>=3. Thus for every line graph G and every such Q,
    ||S−Q||_op >= sqrt(m)−3.
This remains true after independent permutations and diagonal sign switching, since eigenvalues stay unchanged. In particular the archived conference graph of order t²+1 (t odd prime power>=5) has operator-norm distance at least t−3 from every switched isolated-vertex line graph. This makes the loss a quantitative graph-carrier obstruction, not just a failure of a numerical match.

There is also an independent complete-graph disjointness obstruction: for N>=4 let H=KG(N,2), the disjointness graph on edges of K_N. From the unsigned incidence of K_N,
    S(H)=2 B^TB−J−3I.
Its eigenvalues on the constants, the (N−1)-dimensional standard vertex space and the incidence kernel are respectively
    (-N²+9N−14)/2, 2N−7, −3.
The last two have equal magnitudes precisely N=5 (N>=4); hence Petersen is the unique such conference disjointness graph. Combining these rigidity statements singles out the entire literal K5→Petersen→(isolated + line graph K3,3) marked geometry, not merely the radii coincidence.

## Square-sum and Collatz consequence

The first twelve square-sum nodes transport to twelve owned edges in the repaired three-tree forest, with component sizes 5,4,3. The heptagonal Collatz construction similarly retains a finite marked rooted tree; arbitrary finite connected subtrees are trees. A line graph of any forest with at least two edges cannot satisfy the conference identity with an isolated mark, since C5 and K3,3 are excluded by acyclicity. Even the repaired 12-edge forest has distance >=sqrt(12)−3 from a hypothetical 13×13 conference matrix (no such real symmetric conference matrix exists at odd order; use the quantitative statement only at admissible orders). At 14-edge tree the analogous odd-order comparison is likewise vacuous. The meaningful comparison after a suitable admissible padding of the edge carrier is the same min–max obstruction at the padded order. Thus preserving node/edge ownership and Banach contraction of a tree is not equivalent to recovering Petersen's full signed conference geometry. No Collatz convergence or Chan–Pak result is inferred.

The distinction complements the peer's [binary-word central bank and its coloring restriction](https://github.com/eliottcassidy2000/each-problem/commit/026278fb0cdc52c781055b9353000399a5c61bd2): edge-coloring and conference structure are different invariant levels. Three archived anchors within the same synthesis are THM-261's root orthogonality, THM-3334's parabolic spine, and THM-4116's ordered boundary gluing; none alone establishes graph equivalence.

## Exact named Seidel error under the first-twelve and 15-vertex tree transport

For any finite rooted forest F with one named root per component, identify each non-root vertex v with its parent edge. Let F0 be the graph induced by the non-root vertices. Under this canonical bijection the line graph L(F) has adjacency
    A(L(F)) = A(F0) + direct_sum_(parents p) A(K_{c(p)}),
where c(p) is the number of children of p and each complete block acts on the named sibling set. This follows by exhausting how two parent edges can share a physical endpoint: parent-child incidence or common parent. The blocks are disjoint and their edges are absent in the original forest. Consequently the exact Seidel discrepancy is -2 times this sibling matrix: each block of size c>=2 has eigenvalues -2(c−1) once and +2 with multiplicity c−1. All singleton and empty blocks vanish. In particular the rank is sum_{c>=2}c, the squared Frobenius norm is 4 sum c(c−1), and the operator norm is 2 max(c−1,0). This is a named structural error, not a numerical overlap. It also records why the graph-coloring-bank ratio in today's peer discussion may change.

For the repaired square-sum board, root the path A at 17, B at 16, C at 18. The only nontrivial sibling sets are {4,11} at parent 5 and {2,9} at parent 7. Thus the exact difference equals -2 times two independent two-vertex swaps: spectrum −2 (2), +2 (2), 0 (8); rank 4, Frobenius norm 4, operator norm 2. The equal component cardinalities (5,4,3) survive the ownership map but the Seidel form does not.

For the user's marked 15-vertex odd inverse/heptagonal tree, root at 1. Its six root children produce the c=6 block; the only other branching parents are 5 and 85, each with two children. On the fourteen parent-edge labels, the difference from the root-deleted tree therefore has eigenvalues −10 once, −2 twice, +2 seven times, 0 four times. Rank 10, squared Frobenius norm 136, operator norm 10. The marked arithmetic branches are all actual inverse steps in the finite basin; the sibling graph is what gets added when node ownership is converted to edge adjacency. The six occupied sides of the heptagon correspond to K6 in the sibling block, so the heptagonal side representation cannot be used as a literal lossless Seidel transport. This is another precise explanation of why the contraction is geometric on the known inverse tree but cannot establish all-integer coverage.
