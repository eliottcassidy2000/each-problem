# S214: exact triangle-bootstrap seed budget for positive induced births

Status: PROVED for all tournaments, all induced starting sets. Finite controls independently enumerate every insertion-order cost through six. This strengthens S214's induced-growth statement to an order-aware bound; no full Chan–Pak theorem.

Primary source [S214 forced shuffle and induced growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md). It proves that a new vertex v increases H exactly when v belongs to a directed triangle with two old vertices, and any positive birth satisfies H_new+1≥(3/2)(H_old+1). For the empty parent use H(empty)=1. S16's first-creator genealogy, S210's packed-cycle site and S85's component sheaf make natural the following exact optimization.

## 1. A bootstrap hypergraph

Fix output tournament Y and starting induced set X. Let cl(A) be the closure obtained by repeatedly adding the third vertex of any directed triangle whose other two vertices are already present. It is the two-neighbour bootstrap closure of the hypergraph of actual directed triangles. A new vertex is a positive birth exactly when one such triangle completes at that step.

Let s(X,Y) be the minimum number of extra seeds R⊆V(Y)\X for which cl(X∪R)=V(Y). Then the maximum possible number of positive births among all orders from X to Y is **|Y\X|−s(X,Y)**.

Proof: in any order, collect the vertices born with zero increment. Starting with X and those vertices, every remaining vertex can be added by a triangle, in its original order. Therefore the zero-increment count is at least s. Conversely add a minimum contagious seed set first and then any closure order. The latter births are positive, so at most s births have zero increment; the lower bound forces equality. Unlike just hitting all new triangles, the bootstrap constraint records which named contacts can be completed in sequence.

## 2. Every strong tournament has a contagious pair through any named vertex

A module M of Y is a subset to which every outside vertex relates uniformly, beating every member or losing to every member. Singleton and whole-set modules are allowed.

Lemma: a nonempty strongly connected subset S with at least three vertices is triangle-closed iff it is a module. If v outside S has both in- and out-neighbours in S, partition S into A=v's out-neighbours and B=v's in-neighbours. No triangle through v would imply B→A. If both nonempty, this contradicts strongness of S. Conversely uniform relation prevents a triangle with two vertices in S. Adding an outside vertex by a directed triangle to a strong S keeps S strong (it has at least one entering and one outgoing edge). So closing a directed triangle always produces a strong module.

For strongly connected Y with n≥3, the maximal proper nonempty modules partition V. To prove disjointness, if two distinct maximal proper modules overlap, their union is a module (an outside vertex must have the same uniform orientation to each, because of the overlap). Maximality implies their union is V. But the three nonempty sets A\B,A∩B,B\A then form a transitive ordered triple of blocks in one of the two possible orders: if from the first to the third, the module relations force first→middle→third, and conversely. This contradicts strongness. Every vertex is in a maximal proper module since singleton modules exist. The quotient tournament on these modules is strongly connected (otherwise its ordered SCC cut lifts to Y), hence has at least three vertices. In a strong tournament every vertex lies on a directed triangle; otherwise its in-neighbours beat all its out-neighbours, a separating order cut.

Given ANY named vertex x of Y, choose a quotient triangle through the module of x and representatives y,z in the other two modules. Then cl({x,y}) contains z, and the closure is strong, hence is a module. It meets three distinct maximal proper modules and cannot be contained in any one of them, so it is the whole of Y. Thus x plus one extra seed suffices. If x is an existing vertex, all other unseeded vertices can be born positively.

## 3. Complete seed formula and induced-growth corollary

Let C run over strong components of Y. No directed triangle meets two components. For a singleton C, the seed cost is [X∩C empty]. For a nontrivial strong C (necessarily order≥3), it is
- 2 if X∩C is empty (one seed cannot start a triangle; Section 2 gives two),
- 0 if cl_C(X∩C)=C,
- 1 otherwise (choose a named x∈X∩C and its contagious pair; at least one extra seed is necessary).

Sum those costs over C to obtain s(X,Y) exactly. This is a simple finite graph algorithm, not an estimate.

Now from S214's growth inequality applied along the optimizing order,

    H(Y)+1 ≥ (3/2)^(|Y\X|−s(X,Y)) · (H(X)+1).

For strong Y and nonempty X, s≤1, so if |Y|>|X|,

    H(Y)+1 ≥ (3/2)^(|Y|−|X|−1) · (H(X)+1).

If X already triangle-generates Y the exponent improves by one. Equivalently an induced strong extension at bounded count ratio has bounded added order, not only bounded number of count-positive births. If X itself is strong with ≥3 vertices, the closure is exactly its *least strong module containing X*: every closure is strong; every module containing X contains all vertices added by triangle closure; the closed set is a module. A strong starting set that meets distinct maximal proper modules already has s=0. In particular any directed triangle in a prime tournament generates it. These results address the owner's tournament-growth-as-information problem using a literal hypergraph, rather than an assumed correspondence with Pythagorean trees.

## 4. Independent finite verification

Every labelled tournament on 1..6 vertices (33,867 boards) and every initial subset (2,131,018 controls). Direct DP computes the minimum number of zero-increment births without using the closure formula: on state S, minimize [there is no directed triangle containing next v and two members of S]+cost(S∪v). Separately compute SCCs and iterative hypergraph closure, and compare with the sum formula above; no discrepancy. In addition, for all 22,890 labelled strong boards of orders 3..6 and 136,742 named vertices, there is tested a second seed whose closure is all vertices. The proof, not that census, gives the all-order statement.

The exact DP replay rule just given uses only finite bit masks. SCC computation by transitive closure; triangle masks have each of their three vertices within-support outdegree one. It is independent of the Hamilton-path computation except for the already proved S214 birth criterion.

S16 genealogy, S210 cycle-packing/hypergraph faces, S85 component sheaf, and S213 endpoint defects supply old mechanisms. Fermat's S6042 induced-gap fence instead bounds a fine increment; the bootstrap closure gives a complementary exact budget for unavoidable positive growth at a prescribed induced distance. It does not solve first-creator strength or unrestricted spectrum.
